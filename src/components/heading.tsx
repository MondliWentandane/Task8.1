import React from "react";

const NavBar: React.FC =()=>{
    return(
        <div id="theNav">
            <img src="viteLogo" alt="" />
            <div style={{width:"300px",
                height: "300px",
                backgroundColor: "red"
            }}></div>
        </div>
    );
}

export default NavBar;