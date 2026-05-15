function Popup({copied}){
    return <section>
     {copied &&(
       <div>
            copied to clipboard
         </div>
     )
       
     }
    </section>
}
export default Popup;