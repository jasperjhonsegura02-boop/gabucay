function skills(){
    let skill = document.getElementById("menuList").value;

    switch (skill){
        case "click me":
            document.getElementById("text1").innerText = "SKILLS";
            document.getElementById("name").style.paddingTop="-200px"
            document.getElementById("text2").innerText = "SPORTS";
            document.getElementById("text3").innerText = "PROJECT";

        
    }
    
                
    }
    let menuOpen = false;

    function skills() {
        const menu = document.getElementById("menuList");
    
        if (!menuOpen) {
            // First Click → Show Menu
            menu.style.display = "block";
            menuOpen = true;
        } else {
            // Second Click → Hide Menu
            menu.style.display = "none";
            menuOpen = false;
        }
    }
    
    
 
