import type { NextConfig } from 'next';
const version='cookie-demo-v1';
const config:NextConfig={poweredByHeader:false,outputFileTracingRoot:process.cwd(),turbopack:{root:process.cwd()},experimental:{agentUpgrade:false,cpus:1},images:{unoptimized:true},async headers(){return [{source:'/:path*',headers:[{key:'X-Cookie-Demo',value:version},{key:'X-Content-Type-Options',value:'nosniff'}]}];},async redirects(){return [['/products','/demo/products'],['/products/:slug','/demo/products/:slug'],['/cart','/demo/cart'],['/checkout','/demo/checkout'],['/login','/demo/login'],['/register','/demo/register'],['/profile','/demo/login'],['/admin','/demo/admin'],['/orders','/demo/history']].map(([source,destination])=>({source,destination,permanent:false}));}};
export default config;
