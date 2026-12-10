function Footer() {

    const anio = new Date().getFullYear();
    
    return (
    <footer className="footer">
        <p>
            {anio} Tecno Valle  franci Yohana Rivera-3223898
        </p>
       
        <p className="footer__api">

            <a href="https://fakestoreapi.com/products/category/elect ronics" target="_blank" rel="noreferrer">
           FakeStoreAPI 
            </a> 
            {' '}
           y{' '}

           <a href="https://dummyjson.com/products/category/lapto ps" target="_blank" rel="noreferrer">
           DummyJSON
            </a>
        </p>
      
    </footer>
  );
};

export default Footer;