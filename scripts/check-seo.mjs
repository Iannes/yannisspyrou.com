import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
const origin = 'https://www.yannisspyrou.com';
const walk = dir => readdirSync(dir, {withFileTypes:true}).flatMap(e => e.isDirectory() ? walk(join(dir,e.name)) : [join(dir,e.name)]);
const files = walk('dist');
const pages = files.filter(p => p.endsWith('/index.html') || p === 'dist/404.html');
assert(pages.length > 8, 'Expected generated pages');
const urls = new Set();
for (const p of pages) {
  const html = readFileSync(p,'utf8');
  const utility = /(?:404\.html|contact\/success\/index\.html)$/.test(p);
  assert.match(html, /<title>[^<]+<\/title>/, p);
  assert.match(html, /<meta\b[^>]*name="description"[^>]*content="[^"]+"/, p);
  const links = [...html.matchAll(/<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"/g)];
  if (utility) { assert.match(html, /name="robots"[^>]*content="noindex, follow"/, p); assert.equal(links.length,0,p); }
  else {
    assert.equal(links.length,1,p);
    const path = '/' + p.slice(5).replace(/index\.html$/, '');
    const encodedPath = path.split('/').map(encodeURIComponent).join('/');
    assert.equal(links[0][1],origin+encodedPath,p);
    assert(!urls.has(links[0][1]),p); urls.add(links[0][1]);
  }
  for (const match of html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) JSON.parse(match[1]);
}
const slugs = ['what-happens-when-you-stop-managing-your-ai-agents','what-happens-when-your-ai-agent-forgets-everything','elastic-software-engineering-workforce','appsync-backend-setup-and-react','connect-to-the-appsync-api-with-react','get-started-with-aws-amplify-and-react','how-to-upload-and-parse-a-pdf-in-nextjs','password-recovery-nextjs-supabase'];
for (const [i,slug] of slugs.entries()) {
  const html = readFileSync('dist/blog/'+slug+'/index.html','utf8');
  assert.match(html, /"@type":"BlogPosting"/,slug);
  assert.equal(html.includes('no longer actively maintained'),i>=3,slug);
}
const sitemap = files.filter(p=>/sitemap-\d+\.xml$/.test(p)).map(p=>readFileSync(p,'utf8')).join('');
assert(sitemap.length>0,'Missing sitemap');
for (const url of urls) assert(sitemap.includes('<loc>'+url+'</loc>'),url);
assert(!sitemap.includes('/contact/success'), 'Utility URL in sitemap');
assert(!files.some(p=>/^dist\/(drafts|research-journal|docs)\//.test(p)), 'Non-public directories emitted');
console.log('SEO checks passed for '+pages.length+' HTML pages');
