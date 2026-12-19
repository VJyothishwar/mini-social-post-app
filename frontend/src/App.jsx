
import {useEffect,useState} from 'react';
const API=import.meta.env.VITE_API_URL||'http://localhost:5000';
export default function App(){
 const [user,setUser]=useState(JSON.parse(localStorage.getItem('user')||'null'));
 const [mode,setMode]=useState('login'),[form,setForm]=useState({}),[posts,setPosts]=useState([]),[text,setText]=useState(''),[image,setImage]=useState(''),[comments,setComments]=useState({}),[msg,setMsg]=useState('');
 const load=()=>fetch(API+'/api/posts').then(r=>r.json()).then(setPosts).catch(()=>setMsg('Backend not reachable'));
 useEffect(load,[]);
 const call=async(path,body)=>{const r=await fetch(API+path,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+(user?.token||'')},body:JSON.stringify(body)});const d=await r.json();if(!r.ok)throw new Error(d.message||'Error');return d;};
 const auth=async e=>{e.preventDefault();try{const d=await call('/api/auth/'+mode,form);localStorage.setItem('user',JSON.stringify(d));setUser(d);setMsg('');}catch(e){setMsg(e.message);}};
 const file=e=>{const f=e.target.files[0];if(!f)return;if(f.size>2000000)return setMsg('Image max 2MB');const r=new FileReader();r.onload=()=>setImage(r.result);r.readAsDataURL(f);};
 const post=async()=>{try{const d=await call('/api/posts',{text,image});setPosts([d,...posts]);setText('');setImage('');}catch(e){setMsg(e.message);}};
 const update=d=>setPosts(posts.map(p=>p._id===d._id?d:p));
 return <><header><b>Mini Social Post</b>{user?<span>{user.username} <button className='light' onClick={()=>{localStorage.removeItem('user');setUser(null);}}>Logout</button></span>:null}</header>
 <div className='wrap'>{msg&&<div className='card'>{msg}</div>}
 {!user?<form className='card' onSubmit={auth}><h2>{mode==='login'?'Login':'Signup'}</h2>
 {mode==='signup'&&<input placeholder='Username' required onChange={e=>setForm({...form,username:e.target.value})}/>}
 <input placeholder='Email' type='email' required onChange={e=>setForm({...form,email:e.target.value})}/>
 <input placeholder='Password' type='password' required onChange={e=>setForm({...form,password:e.target.value})}/>
 <button>{mode==='login'?'Login':'Signup'}</button><button type='button' className='light' onClick={()=>setMode(mode==='login'?'signup':'login')}>{mode==='login'?'Create account':'Already have account'}</button></form>
 :<div className='card'><textarea placeholder='Write a post...' value={text} onChange={e=>setText(e.target.value)}/><input placeholder='Image URL (optional)' onChange={e=>setImage(e.target.value)}/><input type='file' accept='image/*' onChange={file}/>{image&&<img className='post' src={image}/>}<button onClick={post}>Post</button></div>}
 {posts.map(p=><div className='card' key={p._id}><b>{p.username}</b> <span className='muted'>{new Date(p.createdAt).toLocaleString()}</span>
 {p.text&&<p>{p.text}</p>}{p.image&&<img className='post' src={p.image}/>}
 <p className='muted'>{p.likes.length} likes · {p.comments.length} comments</p>
 {user&&<><button className='light' onClick={()=>call(`/api/posts/${p._id}/like`,{}).then(update)}>{p.likes.includes(user.username)?'Unlike':'Like'}</button>
 <div className='row'><input placeholder='Write comment' value={comments[p._id]||''} onChange={e=>setComments({...comments,[p._id]:e.target.value})}/><button onClick={()=>call(`/api/posts/${p._id}/comment`,{text:comments[p._id]}).then(d=>{update(d);setComments({...comments,[p._id]:''});})}>Comment</button></div></>}
 {p.comments.map((c,i)=><p key={i}><b>{c.username}:</b> {c.text}</p>)}</div>)}
 </div></>;
}
