import { navIcons, navLinks } from '#constants';
import dayjs from 'dayjs';
import React from 'react';

const Navbar = () => {
    return (
        <nav>
            <div className="">
                <img src="/images/logo.svg" alt="logo" />
                <p className="font-bold">Jitendra Protfolio</p>
                <ul>
                    {navLinks.map((item) => (
                        <li key={item.id}>{item.name}</li>
                    ))}
                </ul>
            </div>
            <div>
                <ul>
                    {navIcons.map((item) => (
                        <img
                            key={item.id}
                            src={item.img}
                            alt={`icon-${item.id}`}
                            className="icon-hover"
                        />
                    ))}
                </ul>
                <time>{dayjs().format('ddd MMM D YYYY h:mm A')}</time>
            </div>
        </nav>
    );
};

export default Navbar;
