import {Login} from './Login';
import {Shop} from './Shop';
import {Cart} from './Cart';
import {Checkout} from './Checkout';
import {Wishlist} from './Wishlist';
import {Register} from './Register';

export class POManager
{
 constructor(page){

    this.page = page;
    this.login = new Login(page);
    this.shop = new Shop(page);
    this.cart = new Cart(page);
    this.checkout = new Checkout(page);
    this.Wishlist = new Wishlist(page);
    this.register = new Register(page);
 }

loginPOM(){
    return this.login;
};
RegisterPOM(){
    return this.register;
};
shopPOM(){
    return this.shop;
};
cartPOM(){
    return this.cart;

};
checkoutPOM(){
    return this.checkout;

};
WishlistPOM(){
    return this.Wishlist;

};

};







































