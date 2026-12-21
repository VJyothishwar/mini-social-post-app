import {useEffect,useState} from 'react';
const API=import.meta.env.VITE_API_URL||'http://localhost:5000';
const initials=name=>(name||'?').trim().slice(0,2).toUpperCase();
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
 const totalLikes=posts.reduce((n,p)=>n+p.likes.length,0);
 const totalComments=posts.reduce((n,p)=>n+p.comments.length,0);
 return <div className='shell'>
  <div className='aurora' aria-hidden='true'><span className='orb orb-a'/><span className='orb orb-b'/><span className='orb orb-c'/><span className='stars'/></div>
  <header className='topbar'>
   <a className='brand' href='/'><span className='brand-mark'>✦</span><span>Mini Social <em>Post</em></span></a>
   {user
    ? <div className='session'><span className='avatar avatar-sm'>{initials(user.username)}</span><span className='session-name'>{user.username}</span><button className='btn btn-ghost' onClick={()=>{localStorage.removeItem('user');setUser(null);}}>Logout</button></div>
    : <span className='topbar-tag'>Aurora Glass</span>}
  </header>

  <main className='wrap'>
   <section className='hero'>
    <p className='eyebrow'>✦ A tiny social universe</p>
    <h1>Share a moment.<br/><span className='grad'>Light up the feed.</span></h1>
    <p className='hero-sub'>Post your thoughts and photos, like what you love, and join the conversation — all in one glowing little space.</p>
    <div className='stats'>
     <div className='stat'><b>{posts.length}</b><span>Posts</span></div>
     <div className='stat'><b>{totalLikes}</b><span>Likes</span></div>
     <div className='stat'><b>{totalComments}</b><span>Comments</span></div>
    </div>
   </section>

   {msg&&<div className='alert' role='alert'>{msg}</div>}

   {!user
    ? <form className='card auth-card' onSubmit={auth}>
       <div className='auth-head'>
        <span className='auth-icon'>✦</span>
        <h2>{mode==='login'?'Welcome back':'Join the glow'}</h2>
        <p>{mode==='login'?'Login to post, like and comment.':'Create your account in seconds.'}</p>
       </div>
       <div className='tabs'>
        <button type='button' className={mode==='login'?'tab active':'tab'} onClick={()=>setMode('login')}>Login</button>
        <button type='button' className={mode==='signup'?'tab active':'tab'} onClick={()=>setMode('signup')}>Signup</button>
       </div>
       {mode==='signup'&&<label className='field'><span>Username</span><input placeholder='Your username' required onChange={e=>setForm({...form,username:e.target.value})}/></label>}
       <label className='field'><span>Email</span><input placeholder='you@example.com' type='email' required onChange={e=>setForm({...form,email:e.target.value})}/></label>
       <label className='field'><span>Password</span><input placeholder='Your password' type='password' required onChange={e=>setForm({...form,password:e.target.value})}/></label>
       <button className='btn btn-primary btn-block'>{mode==='login'?'Login →':'Create account →'}</button>
       <button type='button' className='switch-link' onClick={()=>setMode(mode==='login'?'signup':'login')}>{mode==='login'?'New here? Create account':'Already have an account? Login'}</button>
      </form>
    : <section className='card composer'>
       <div className='composer-head'>
        <span className='avatar'>{initials(user.username)}</span>
        <div><b>{user.username}</b><span className='muted'>What's glowing today?</span></div>
       </div>
       <textarea placeholder='Write a post...' value={text} onChange={e=>setText(e.target.value)}/>
       <div className='composer-tools'>
        <input className='url-input' placeholder='Image URL (optional)' onChange={e=>setImage(e.target.value)}/>
        <label className='btn btn-ghost file-btn'>🖼 Add photo<input type='file' accept='image/*' onChange={file} hidden/></label>
       </div>
       {image&&<img className='post-img preview' src={image} alt='Post preview'/>}
       <div className='composer-foot'>
        <span className='muted'>{text.length} characters</span>
        <button className='btn btn-primary' onClick={post}>Publish post ✦</button>
       </div>
      </section>}

   <div className='feed-head'><h2>Live feed</h2><span className='live-dot'><i/> {posts.length} {posts.length===1?'post':'posts'}</span></div>

   {posts.length===0&&<div className='card empty'><span className='empty-icon'>✦</span><b>No posts yet</b><p className='muted'>Be the first to light up the feed.</p></div>}

   {posts.map((p,i)=><article className='card post-card' key={p._id} style={{animationDelay:(i%8)*0.07+'s'}}>
    <div className='post-head'>
     <span className='avatar'>{initials(p.username)}</span>
     <div className='post-meta'><b>{p.username}</b><span className='muted'>{new Date(p.createdAt).toLocaleString()}</span></div>
    </div>
    {p.text&&<p className='post-text'>{p.text}</p>}
    {p.image&&<img className='post-img' src={p.image} alt={'Post by '+p.username}/>}
    <div className='post-actions'>
     {user
      ? <button className={p.likes.includes(user.username)?'action liked':'action'} onClick={()=>call(`/api/posts/${p._id}/like`,{}).then(update)}><span className='heart'>{p.likes.includes(user.username)?'♥':'♡'}</span> {p.likes.length} {p.likes.length===1?'like':'likes'}</button>
      : <span className='action static'><span className='heart'>♡</span> {p.likes.length} {p.likes.length===1?'like':'likes'}</span>}
     <span className='action static'>💬 {p.comments.length} {p.comments.length===1?'comment':'comments'}</span>
    </div>
    {p.comments.length>0&&<div className='comments'>
     {p.comments.map((c,j)=><div className='comment' key={j}><span className='avatar avatar-sm'>{initials(c.username)}</span><p><b>{c.username}</b> {c.text}</p></div>)}
    </div>}
    {user&&<div className='row comment-row'>
     <span className='avatar avatar-sm'>{initials(user.username)}</span>
     <input placeholder='Write a comment...' value={comments[p._id]||''} onChange={e=>setComments({...comments,[p._id]:e.target.value})}/>
     <button className='btn btn-primary btn-sm' onClick={()=>call(`/api/posts/${p._id}/comment`,{text:comments[p._id]}).then(d=>{update(d);setComments({...comments,[p._id]:''});})}>Comment</button>
    </div>}
   </article>)}

   <footer className='footer'>Mini Social Post ✦ React · Node · Express · MongoDB</footer>
  </main>
 </div>;
}
