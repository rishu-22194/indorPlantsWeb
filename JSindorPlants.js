//----------------this file is for javascript for Indor plants website---------------------------
document.addEventListener("DOMContentLoaded",()=>{

    let optionIcon=document.getElementById("optionIcon");
    optionIcon.addEventListener("click",()=>{
        let part2 = document.getElementById("part2");
        part2.style.display = "block";
    });
    optionIcon.addEventListener("mouseout",()=>{
        let part2 = document.getElementById("part2");
        part2.style.display = "none";
    });

})//end of domContentLoading function