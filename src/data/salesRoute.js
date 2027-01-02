import {createContext,useContext,useEffect,useState} from 'react'
import {useLocation} from 'react-router-dom'
import {posts} from './posts.jsx'
import {categories,catalogInquiry} from './categories.jsx'
import {inquiryCategory} from './verifiedImages.js'
import {anchorFor} from './modelViews.js'

const topics={
  'custom-printed-cups':['mixed','logo printing, quantities per design and a proof'],
  'clear-plastic-cups-with-lids':['pet','clear PET cups with matching lids'],
  'bubble-tea-cups':['mixed','95 mm boba cups and a matching lid or sealing film'],
  'pet-cold-cups':['pet','PET cold cups and compatible lids for iced drinks'],
  'injection-pp-cups':['pp','injection PP cup models and sample options'],
  'lids-sealing-films':['lids','lids and film for my current cup'],
  'paper-pla-cups':['paper','paper and PLA cups for my menu'],
  'food-packaging':['food','food packaging sizes and samples'],
  products:['mixed','wholesale cups and food packaging']
}
const chat='https://wa.me/8618102511685'
const chatLink=message=>chat+'?text='+encodeURIComponent(message)
export const SalesDraft=createContext([null,null])
// Only publish the selected model and calculated quantities. Contact details stay in the form.
export function useStoreDraft(slug,model,details,quote){
  const [,setDraft]=useContext(SalesDraft)
  const {pathname,search}=useLocation()
  useEffect(()=>{
    if(!details || !setDraft)return
    const message='Hello Claropack, please quote '+model+'.\n'+details+'\nhttps://claropack.com/blog/'+slug+'/'
    setDraft({page:pathname+search,quote,whatsapp:chatLink(message)})
    return ()=>setDraft(null)
  },[setDraft,pathname,search,slug,model,details,quote])
}
function guideChat(slug){
  return chatLink('Hello Claropack, I have a sourcing question about “'+posts[slug].title+'”\nhttps://claropack.com/blog/'+slug+'/')
}

export function useSalesRoute(){
  const {pathname,state,hash,search}=useLocation()
  const [draft]=useContext(SalesDraft)
  const active=draft?.page===pathname+search?draft:null
  // Prerendered product URLs have no fragment or navigation state.
  const [ready,setReady]=useState(false)
  useEffect(()=>setReady(true),[])
  const path=pathname.replace(/^\/|\/$/g,'')
  const slug=path.match(/^blog\/([a-z0-9-]+)$/)?.[1]
  if(slug && Object.hasOwn(posts,slug)){
    const q=new URLSearchParams({from:slug,category:inquiryCategory(slug)})
    if(slug==='cup-caliber-standardization-guide')q.set('category','lids')
    if(slug==='74mm-pet-dessert-cups-sourcing-guide')q.set('category','pet')
    if(slug==='pe-vs-pla-lined-paper-bowls'){q.set('category','food');q.set('item','bowls')}
    if(slug==='strawless-sipper-lids-guide')q.set('closure','Strawless lid')
    if(slug==='cup-sealing-film-machine-guide')q.set('closure','Sealing film')
    if(slug==='smoothie-cups-dome-lid-clearance')q.set('closure','Dome lid')
    if(posts[slug].topic==='Custom printing'||/print|branding/.test(slug))q.set('intent','print')
    return {quote:active?.quote||'/contact/?'+q,whatsapp:active?.whatsapp||guideChat(slug),guide:slug}
  }
  if(path==='contact')return {quote:'#quote-start',whatsapp:active?.whatsapp||chat}
  const from=path.replace(/^products\//,'')
  if(!Object.hasOwn(topics,from))return {quote:'/contact/',whatsapp:chat}
  const guide=ready && typeof state?.guide==='string' && Object.hasOwn(posts,state.guide)?state.guide:''
  const [category,topic]=topics[from]
  const name=ready && categories[from]?.specs.rows.find(row=>hash==='#'+anchorFor(row[0]))?.[0]
  const quote=catalogInquiry(category,from,name,guide)+(from==='custom-printed-cups'?'&intent=print':'')
  const message='Hello Claropack, please help me with '+(name||topic)+'. https://claropack.com/'+path+'/'+(name?hash:'')+(guide?'\nGuide: https://claropack.com/blog/'+guide+'/':'')
  return {quote,whatsapp:chatLink(message),guide}
}
