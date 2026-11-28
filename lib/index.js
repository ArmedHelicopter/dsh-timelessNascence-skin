// dsh-nascence-skin — 宿主侧：只提供本皮肤的静态资源（字体 + 启动动画）。
//
// 字体放在 lib/fonts/ 下，由 /dsh-nascence-skin/fonts 前缀路由发给页面；
// 启动动画放在包根 assets/ 下，由 /dsh-nascence-skin/assets 前缀路由发给页面（支持 Range）。
// 两个路由都是白名单，避免路径拼接把包目录暴露出去；表现层仍然完全在 client.js 里。
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = path.dirname(fileURLToPath(import.meta.url))

export const FONT_PREFIX = '/dsh-nascence-skin/fonts'
export const ASSET_PREFIX = '/dsh-nascence-skin/assets'

const FONT_DIR = path.resolve(HERE, 'fonts')
const ASSET_DIR = path.resolve(HERE, '..', 'assets')
// 本机覆盖目录：放在 DSH_HOME 下、仓库之外。用户可以把自己的启动动画（例如私人剪辑）放到
// <DSH_HOME>/dsh-nascence-skin/splash.webm，它会优先于包内的原创动画；包里永远不带第三方素材。
export const LOCAL_ASSET_DIR = path.join(process.env.DSH_HOME || path.join(os.homedir(), '.dsh'), 'dsh-nascence-skin')

const FONTS = new Map([
  ['proportional.woff2', 'font/woff2'],
  ['monospaced.woff2', 'font/woff2'],
  ['orbitron-900.woff2', 'font/woff2'],
])

const ASSETS = new Map([
  ['splash.webm', 'video/webm'],
])

function send(res, status, body, type = 'text/plain; charset=utf-8') {
  res.statusCode = status
  res.setHeader('Content-Type', type)
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.end(body)
}

/** 解析单段 Range 头：bytes=a-b / bytes=a- / bytes=-n。无/多段返回 null（整包），非法返回 'invalid'。 */
export function parseRange(header, size) {
  if (typeof header !== 'string' || !header.startsWith('bytes=')) return null
  const spec = header.slice(6).trim()
  if (spec.includes(',')) return null
  const match = /^(\d*)-(\d*)$/.exec(spec)
  if (!match || (match[1] === '' && match[2] === '')) return 'invalid'
  let start
  let end
  if (match[1] === '') {
    const suffix = Number(match[2])
    if (suffix === 0) return 'invalid'
    start = Math.max(0, size - suffix)
    end = size - 1
  } else {
    start = Number(match[1])
    end = match[2] === '' ? size - 1 : Math.min(Number(match[2]), size - 1)
  }
  if (!Number.isFinite(start) || !Number.isFinite(end) || start > end || start >= size) return 'invalid'
  return { start, end }
}

function makeStaticHandler(prefix, dir, table, options = {}) {
  return async function serveStatic(req, res) {
    const method = req.method || 'GET'
    if (method !== 'GET' && method !== 'HEAD') {
      res.setHeader('Allow', 'GET, HEAD')
      send(res, 405, 'method not allowed')
      return
    }

    let name
    try {
      const pathname = new URL(req.url || '/', 'http://localhost').pathname
      name = decodeURIComponent(pathname.slice(prefix.length)).replace(/^\/+/, '')
    } catch (err) {
      send(res, 400, 'bad path')
      return
    }

    const type = table.get(name)
    if (type === undefined) {
      send(res, 404, 'not found')
      return
    }

    let bytes = null
    if (options.localDir) {
      try { bytes = await fs.readFile(path.join(options.localDir, name)) } catch (err) { bytes = null }
    }
    if (bytes === null) {
      try {
        bytes = await fs.readFile(path.join(dir, name))
      } catch (err) {
        send(res, 500, 'asset unavailable')
        return
      }
    }

    res.setHeader('Content-Type', type)
    // 可被本机覆盖的资源不能标 immutable，否则换了文件浏览器仍用旧缓存。
    res.setHeader('Cache-Control', options.localDir ? 'no-cache' : 'public, max-age=31536000, immutable')
    res.setHeader('X-Content-Type-Options', 'nosniff')

    if (options.ranges) {
      res.setHeader('Accept-Ranges', 'bytes')
      const headers = req.headers || {}
      const range = parseRange(headers.range, bytes.length)
      if (range === 'invalid') {
        res.statusCode = 416
        res.setHeader('Content-Range', `bytes */${bytes.length}`)
        res.end()
        return
      }
      if (range !== null) {
        const chunk = bytes.subarray(range.start, range.end + 1)
        res.statusCode = 206
        res.setHeader('Content-Range', `bytes ${range.start}-${range.end}/${bytes.length}`)
        res.setHeader('Content-Length', String(chunk.length))
        res.end(method === 'HEAD' ? undefined : chunk)
        return
      }
      res.setHeader('Content-Length', String(bytes.length))
    }

    res.statusCode = 200
    res.end(method === 'HEAD' ? undefined : bytes)
  }
}

export const serveFont = makeStaticHandler(FONT_PREFIX, FONT_DIR, FONTS)
export const serveAsset = makeStaticHandler(ASSET_PREFIX, ASSET_DIR, ASSETS, { ranges: true, localDir: LOCAL_ASSET_DIR })

export default {
  name: 'dsh-nascence-skin',
  apply(ctx) {
    // webServer 由宿主提供；与桌宠一样，等 service 就绪后再注册。
    ctx.inject(['webServer'], (injected) => {
      injected.effect(() => injected.webServer.register({
        kind: 'prefix',
        path: FONT_PREFIX,
        handler: serveFont,
      }))
      injected.effect(() => injected.webServer.register({
        kind: 'prefix',
        path: ASSET_PREFIX,
        handler: serveAsset,
      }))
    })
  },
}
