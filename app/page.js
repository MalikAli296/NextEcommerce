"use client";

import Link from 'next/link';
import { useState } from 'react';
import styles from './home.module.css'; 

export default function Page() {
    const [inputValue, setInputValue] = useState('');

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Welcome to the Shop</h1>
            <p className={styles.subtitle}>Explore, search, and connect with us.</p>
            
            <nav className={styles.mainNav}>
                <ul className={styles.navList}>
                    <li><Link href="/about" className={styles.navLink}>About Us</Link></li>
                    <li><Link href="/products" className={styles.navLink}>Products</Link></li>
                    <li><Link href="/contact" className={styles.navLink}>Contact Us</Link></li>
                </ul>
            </nav>
            
            <div className={styles.searchSection}>
                <input
                    type="text"
                    placeholder="Enter Product ID (e.g., 123)"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    className={styles.searchInput}
                />
                {/* Use the Link as the button/CTA */}
                <Link 
                    href={`/products/${inputValue}`} 
                    className={styles.searchButton}
                >
                    Go to Product: {inputValue || '...'}
                </Link>
            </div>
        </div>
    );
}