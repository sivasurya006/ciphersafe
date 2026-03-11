import { AES_encrypt } from './encryption.js';
import { AES_decrypt } from './decryption.js';

function setCookie(key,value,days){
    let date = new Date();
    date.setTime(date.getTime() + (days*24*60*60*1000));
    let exp = "expires="+date.toUTCString();
    document.cookie = key+"="+value+";"+exp+"path=/";
}

function getCookie(name){
    let cookies = document.cookie.split("; ");
    for (let c of cookies) {
      let [key, val] = c.split("=");
      if (key === name){
        return val;
      }
    return null;
  }
}


(() => {
    let fileAccessGranted = getCookie("fileAccessGranted");
    if(fileAccessGranted === "true"){
        document.getElementById("home-section").classList.remove('hidden-sections');
    }else{
        setCookie("fileAccessGranted","false",1);
        document.getElementById("permission-box").classList.remove('hidden-sections');
    }
})();

const homeNav = document.getElementById('nav');
homeNav.addEventListener('click' ,(e) => {
    if(e.target.tagName == 'A'){
        const action = e.target.dataset.action;
        const homeSection = document.getElementById('home-section');
        const permissionSection = document.getElementById("permission-box");
        const processSection = document.getElementById('process');
        const previewSection = document.getElementById("preview-section");

        if(action === 'home'){
            homeSection.parentElement.classList.add("center-content");
            homeSection.classList.remove('hidden-sections');
            permissionSection.classList.add('hidden-sections');
            processSection.classList.add('hidden-sections');
            previewSection.classList.add("hidden-sections");
        }
        if(action === 'encrypt'){
            console.log("encrypt");
            homeSection.parentElement.classList.add("center-content");
            homeSection.classList.add('hidden-sections');
            permissionSection.classList.add('hidden-sections');
            processSection.classList.remove('hidden-sections');
            previewSection.classList.add("hidden-sections");
            encryptorView();
        }
        if(action === 'decrypt'){
            homeSection.parentElement.classList.add("center-content");
            homeSection.classList.add('hidden-sections');
            permissionSection.classList.add('hidden-sections');
            processSection.classList.remove('hidden-sections');
            previewSection.classList.add("hidden-sections");
            decryptorView();
        }
    }
});


const home = document.getElementById('home-options');
home.addEventListener('click',(e) =>{
    
    if(e.target.tagName == 'BUTTON'){
        let action = e.target.dataset.action;
        if(action == 'encrypt'){
            if(getCookie('fileAccessGranted') === 'false'){
                home.parentElement.classList.add("hidden-sections");
                document.getElementById('permission-box').classList.remove('hidden-sections');
                return;
            }
            encryptorView();
        }
        if(action == 'decrypt'){
            if(getCookie('fileAccessGranted') === 'false'){
                home.parentElement.classList.add("hidden-sections");
                document.getElementById('permission-box').classList.remove('hidden-sections');
                return;
            }
            decryptorView();
        }
    }
});

function encryptorView(){
    if(getCookie("fileAccessGranted") === 'false'){
        const processSection = document.getElementById('process');
        processSection.classList.add('hidden-sections');
        home.parentElement.classList.add("hidden-sections");
        document.getElementById('permission-box').classList.remove('hidden-sections');
        return;
    }
    const process = document.getElementById('process');
    const head = document.querySelector("#process > h2");
    const subHead = document.querySelector("#process > p");
    const supported = document.querySelector("#supported-files");
    const processButton = document.getElementById("process-button");
    
    home.parentElement.classList.add('hidden-sections');
    process.classList.remove('hidden-sections');
    head.innerText = 'Encrypt File';
    subHead.innerText = 'select a file to encrypt and download your secure file.';
    supported.innerText = 'Maximum file size : 2Mb';
    processButton.innerText = 'Encrypt File';
    processButton.dataset.action = 'encrypt';
}

function decryptorView(){
    if(getCookie("fileAccessGranted") === 'false'){
        const processSection = document.getElementById('process');
        processSection.classList.add('hidden-sections');
        home.parentElement.classList.add("hidden-sections");
        document.getElementById('permission-box').classList.remove('hidden-sections');
        return;
    }
    const process = document.getElementById('process');
    const head = document.querySelector("#process > h2");
    const subHead = document.querySelector("#process > p");
    const supported = document.querySelector("#supported-files");
    const processButton = document.getElementById("process-button");
    
    home.parentElement.classList.add('hidden-sections');
    process.classList.remove('hidden-sections');
    head.innerText = 'Decrypt File';
    subHead.innerText = 'select a file to decrypt and download your secure file.';
    supported.innerText = 'Maximum file size : 6Mb';
    processButton.innerText = 'Decrypt File';
    processButton.dataset.action = 'decrypt';
}


const permissionSection = document.getElementById('permission-box');
permissionSection.addEventListener('click', (e) => {
    if(e.target.tagName == 'BUTTON'){
        const action = e.target.dataset.action;
        const homeSection = document.getElementById('home-section');
        if(action === 'allow'){
            permissionSection.classList.add('hidden-sections');
            homeSection.classList.remove('hidden-sections');
            setCookie("fileAccessGranted","true",1);
        }
        if(action === 'deny'){
            permissionSection.classList.add('hidden-sections');
            homeSection.classList.remove('hidden-sections');
            setCookie("fileAccessGranted","false",1);
        }
    }
});

const processSection = document.getElementById('process');
processSection.addEventListener('click',(e) =>{
    if(e.target.tagName === 'BUTTON'){
        const action = e.target.dataset.action;
        const previewSection = document.getElementById("preview-section");
        if(action === 'encrypt'){
           const files = document.getElementById('user-file').files;
           if(files.length > 0){
            console.log(files[0].size)
               if(files[0].size > 2097152){
                    alert("file too large...");
                    return;
               }
               processSection.classList.add("hidden-sections");
               previewSection.classList.remove("hidden-sections");
               setPreviewModel('encrypt',files[0]);
           }
        }
        if(action === 'decrypt'){
            const files = document.getElementById('user-file').files;
            if(files.length > 0){
                if(files[0].size > 6291456){
                    alert("file too large...");
                    return;
               }
               processSection.classList.add("hidden-sections");
               previewSection.classList.remove("hidden-sections");
               setPreviewModel('decrypt',files[0]);
           }

        }
    }
});


function setPreviewModel(action,file){
    const previewSection = document.querySelector('#preview-section > div');
    previewSection.innerHTML = '';
    const input = document.createElement('input');
    input.type = 'file';
    input.id = 'upload-button';
    input.addEventListener('change',uploadButtonHandler);
    const note = document.createElement('p');
    note.id = 'note';
    const aside = document.createElement('aside');
    aside.append(note,input);
    previewSection.append(aside);
    const preTag  = document.createElement('pre');
    const pTag = document.createElement('p');
    preTag.className = 'content-box';
    pTag.className = 'content-box';
    if(action === 'decrypt'){
        pTag.id = "content-box1";
        pTag.textContent = "Please wait decryption in progress.....";
        preTag.id = "content-box2";
        note.textContent = "Note: If you try to decrypt a normal or corrupted file, it will give incorrect results.";
        previewSection.append(pTag,preTag);
        decryptPreview(file);
        previewSection.parentElement.parentElement.classList.toggle("center-content"); // main tag
        
    }
    if(action === 'encrypt'){
        preTag.id = "content-box1";
        preTag.textContent = "Please wait encryption in progress.....";
        pTag.id = "content-box2";
        note.textContent = "Note: The file can only be decrypted using the Ciphersafe Decryptor.";
        previewSection.append(preTag,pTag);
        encryptPreview(file);
        previewSection.parentElement.parentElement.classList.toggle("center-content");
    }
}


function uploadButtonHandler(e){
    const previewSection = document.querySelector('#preview-section');
    if(e.target.files.length === 0){
       return;
    }
    previewSection.lastElementChild.remove();
    let file = e.target.files[0];
    if(e.target.parentElement.nextElementSibling.tagName === 'P'){
        if(file.size > 6291456){
            alert("file too large...");
            return;
       }
        decryptPreview(file);
    }else{
        if(file.size > 2097152){
            alert("file too large...");
            return;
       }
        encryptPreview(file);
    }
}



function encryptPreview(file){
    let message;
    const fileReader = new FileReader();
    fileReader.readAsText(file);
    fileReader.addEventListener('load', () => {
        message = fileReader.result;
        let contentBox1 = document.getElementById('content-box1');
        let contentBox2 = document.getElementById('content-box2');
        contentBox1.textContent = message;
      
        let [cipherBlocks,key] = AES_encrypt(message);
        const blob = new Blob([key.map(val => val.toString(16))+",",cipherBlocks.flat(2).map(val => val.toString(16))], { type: 'text/plain' });
        const reader = new FileReader();
        reader.readAsText(blob);
        reader.addEventListener('load',() =>{
            contentBox2.textContent = reader.result;
            let url = URL.createObjectURL(blob);
            let link = document.createElement('a');
            link.innerText = "Download";
            document.getElementById('preview-section').appendChild(link);
            link.id = "download";
            link.href = url;
            link.download=file.name;
        });
    });
}

function decryptPreview(file){
    let message;
    const fileReader = new FileReader();
    fileReader.readAsText(file);
    fileReader.addEventListener('load', () => {
        message = fileReader.result;
        let contentBox1 = document.getElementById('content-box1');
        let contentBox2 = document.getElementById('content-box2');
        contentBox1.textContent = message;
        let key  = message.split(',').slice(0,16).map(val => parseInt(val,16));
        let cipherText = message.split(',').slice(16).join(',');
        let plainText = AES_decrypt(cipherText,key);
        const blob = new Blob([plainText], { type: 'text/plain' });
        const reader = new FileReader();
        reader.readAsText(blob);
        reader.addEventListener('load',() =>{
            contentBox2.textContent = reader.result;
            let url = URL.createObjectURL(blob);
            let link = document.createElement('a');
            link.innerText = "Download";
            document.getElementById('preview-section').appendChild(link);
            link.id = "download";
            link.href = url;
            link.download = file.name;
        });
    });
}




