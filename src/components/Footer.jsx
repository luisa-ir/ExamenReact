function Footer() {

    const anio = new Date().getFullYear();
    
    return (
    <footer className="footer">
        <p>
            {anio} Tecno Valle  franci Yohana Rivera-3223898
        </p>
       
        <p className="footer__api">

            <a href="https://fakestoreapi.com/products/category/electronics" target="_blank" rel="noreferrer">
           FakeStoreAPI 
            </a> 
            {' '}
           y{' '}

           <a href="https://dummyjson.com/products/category/laptops" target="_blank" rel="noreferrer">
           DummyJSON
            </a>
        </p>
      
    </footer>
  );
};

export default Footer;