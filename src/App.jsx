import {useState} from 'react';
import AboutUs from './AboutUs';
import ProductList from './ProductList';
import CartItem from './CartItem';
import './App.css';
export default function App(){const [page,setPage]=useState('home');return page==='home'?<main className="landing"><div><h1>Paradise Nursery</h1><p>Bring nature home.</p><button onClick={()=>setPage('products')}>Get Started</button></div><AboutUs/></main>:page==='products'?<ProductList navigate={setPage}/>:<CartItem navigate={setPage}/>;}