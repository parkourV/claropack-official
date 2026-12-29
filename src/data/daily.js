// Keys come from reviewed files, never from URL parameters or a remote CMS.
const articles=import.meta.glob('./daily/*.json',{eager:true,import:'default'})
export const dailyPosts=Object.fromEntries(Object.entries(articles)
  .sort(([,a],[,b])=>b.date.localeCompare(a.date))
  .map(([name,post])=>[name.split('/').pop().slice(0,-5),{...post,author:'Claropack'}]))
