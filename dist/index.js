"use strict";var _=function(v,t){return function(){try{return t||v((t={exports:{}}).exports,t),t.exports}catch(f){throw (t=0, f)}};};var E=_(function(T,d){
var g=require('@stdlib/strided-base-reinterpret-complex64/dist'),o=require('@stdlib/complex-float32-base-mul/dist').assign,q=5;function F(v,t,f,w,c,x,m,y,b,D){var a,i,s,r,e,u,j,l,R,p,n;if(v<=0)return y;if(a=g(t,0),i=g(c,0),s=g(y,0),r=w*2,e=m*2,u=D*2,j=f*2,l=x*2,R=b*2,f===1&&x===1&&b===1){if(p=v%q,p>0)for(n=0;n<p;n++)o(a[r],a[r+1],i[e],i[e+1],s,1,u),r+=j,e+=l,u+=R;if(v<q)return y;for(n=p;n<v;n+=q)o(a[r],a[r+1],i[e],i[e+1],s,1,u),o(a[r+2],a[r+3],i[e+2],i[e+3],s,1,u+2),o(a[r+4],a[r+5],i[e+4],i[e+5],s,1,u+4),o(a[r+6],a[r+7],i[e+6],i[e+7],s,1,u+6),o(a[r+8],a[r+9],i[e+8],i[e+9],s,1,u+8),r+=q*2,e+=q*2,u+=q*2;return y}for(n=0;n<v;n++)o(a[r],a[r+1],i[e],i[e+1],s,1,u),r+=j,e+=l,u+=R;return y}d.exports=F
});var k=_(function(U,h){
var M=require('@stdlib/strided-base-stride2offset/dist'),G=E();function H(v,t,f,w,c,x,m){return G(v,t,f,M(v,f),w,c,M(v,c),x,m,M(v,m))}h.exports=H
});var B=_(function(V,A){
var I=require('@stdlib/utils-define-nonenumerable-read-only-property/dist'),z=k(),J=E();I(z,"ndarray",J);A.exports=z
});var K=require("path").join,L=require('@stdlib/utils-try-require/dist'),P=require('@stdlib/assert-is-error/dist'),Q=B(),O,C=L(K(__dirname,"./native.js"));P(C)?O=Q:O=C;module.exports=O;
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map
