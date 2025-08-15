function modal(OpenModal, ModalWrapper, ModalContent, closeModal = false) {
   const OpenM = document.querySelector(OpenModal);
    const ModalWr = document.querySelector(ModalWrapper);
    const ModalCont = document.querySelector(ModalContent);

    OpenM.classList.add("offer-button");
    ModalWr.classList.add("Modal");
    ModalCont.classList.add("ModalContent");

    OpenM.addEventListener("click", ()=> {
        ModalWr.style.display = "block";
    })
    

    if(closeModal){
        ModalCont.innerHTML += "<span class='close-modal'>&times;</span>";

        const closeBTN = ModalCont.querySelector(".close-modal");   

        closeBTN.addEventListener("click", ()=>{
             ModalWr.style.display = "none";
        })
    }
}
modal(".offer-button", ".Modal", ".Modal-content", true)

