import { createSlice } from '@reduxjs/toolkit'
const load = () => { try { return JSON.parse(localStorage.getItem('wishlist_v2')||'[]') } catch { return [] } }
const save = (items) => { try { localStorage.setItem('wishlist_v2', JSON.stringify(items)) } catch {} }
const slice = createSlice({
  name: 'wishlist',
  initialState: { items: load() },
  reducers: {
    add: (s,a)=>{ if(!s.items.find(i=>i.id===a.payload.id)) s.items.push(a.payload); save(s.items) },
    remove: (s,a)=>{ s.items = s.items.filter(i=>i.id!==a.payload); save(s.items) },
    clear: (s)=>{ s.items = []; save(s.items) }
  }
})
export const { add, remove, clear } = slice.actions
export default slice.reducer
