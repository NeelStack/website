// CloudFront Function (viewer-request) for NeelStack Solutions static S3 hosting.
// Enforces:
//   1. Canonical apex domain redirect (www.neelstack.com -> https://neelstack.com, single-hop 301)
//   2. Legacy SEO redirects (/team -> /about#leadership, index.html/index.php, product aliases -> 301)
//   3. Trailing-slash normalization (trailingSlash: false -> 301)
//   4. Clean Next.js static export rewrites (/services -> /services.html, / -> /index.html)

var CANONICAL_HOST = 'neelstack.com'

var LEGACY_PRODUCT_ALIASES = {
  '/products/ai-company-os': true,
  '/products/naukari-mitra': true,
  '/products/naukarimitra': true,
  '/products/sarakarimitra': true,
  '/products/sarkari-mitra': true,
  '/products/sarkarimitra': true,
}

var EXTENSIONLESS_METADATA_FILES = {
  '/opengraph-image': true,
  '/twitter-image': true,
}

function buildQueryString(qs) {
  if (!qs) return ''
  var parts = []
  for (var key in qs) {
    if (!Object.prototype.hasOwnProperty.call(qs, key)) continue
    var entry = qs[key]
    if (entry.multiValue && entry.multiValue.length > 0) {
      for (var i = 0; i < entry.multiValue.length; i++) {
        var mv = entry.multiValue[i]
        parts.push(mv.value ? key + '=' + mv.value : key)
      }
    } else if (entry && typeof entry.value === 'string' && entry.value.length > 0) {
      parts.push(key + '=' + entry.value)
    } else {
      parts.push(key)
    }
  }
  return parts.length > 0 ? '?' + parts.join('&') : ''
}

function redirect301(location) {
  return {
    statusCode: 301,
    statusDescription: 'Moved Permanently',
    headers: {
      location: { value: location },
    },
  }
}

function resolveRedirectTarget(uri) {
  var lower = uri.toLowerCase()

  if (lower === '/team' || lower === '/team/') {
    return '/about#leadership'
  }
  if (lower === '/index.html' || lower === '/index.php') {
    return '/'
  }
  if (lower.slice(-11) === '/index.html' && uri.length > 11) {
    return uri.slice(0, -11) || '/'
  }
  if (lower.slice(-10) === '/index.php' && uri.length > 10) {
    return uri.slice(0, -10) || '/'
  }

  var noTrail = lower.length > 1 && lower.slice(-1) === '/' ? lower.slice(0, -1) : lower
  if (LEGACY_PRODUCT_ALIASES[noTrail]) {
    return '/products'
  }

  if (uri.length > 1 && uri.slice(-1) === '/') {
    return uri.slice(0, -1)
  }

  return null
}

function handler(event) {
  var request = event.request
  var uri = request.uri || '/'
  var headers = request.headers || {}
  var host = headers.host && headers.host.value ? headers.host.value.toLowerCase() : ''
  var query = buildQueryString(request.querystring)

  var targetPath = resolveRedirectTarget(uri)

  if (host === 'www.' + CANONICAL_HOST) {
    var finalPath = targetPath || uri
    if (finalPath.indexOf('#') !== -1) {
      return redirect301('https://' + CANONICAL_HOST + finalPath)
    }
    return redirect301('https://' + CANONICAL_HOST + finalPath + query)
  }

  if (targetPath) {
    if (targetPath.indexOf('#') !== -1) {
      return redirect301('https://' + CANONICAL_HOST + targetPath)
    }
    return redirect301('https://' + CANONICAL_HOST + targetPath + query)
  }

  if (uri === '/') {
    request.uri = '/index.html'
    return request
  }

  if (EXTENSIONLESS_METADATA_FILES[uri]) {
    return request
  }

  var lastSlash = uri.lastIndexOf('/')
  var lastSegment = lastSlash >= 0 ? uri.slice(lastSlash + 1) : uri
  if (lastSegment.indexOf('.') === -1) {
    request.uri = uri + '.html'
  }

  return request
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { handler }
}
