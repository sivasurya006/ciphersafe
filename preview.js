import { AES_encrypt } from './encryption.js';
import { AES_decrypt } from './decryption.js';

export function setPreviewModel(action,file){
    const previewSection = document.querySelector('#main > div');
    const preTag  = document.createElement('pre');
    const pTag = document.createElement('p');
    preTag.className = 'content-box';
    pTag.className = 'content-box';
    if(action === 'decrypt'){
        pTag.id = "content-box1";
        pTag.textContent = "Upload .enc file to decrypt";
        preTag.id = "content-box1";
        previewSection.append(pTag,preTag);
        decryptPreview(file);
    }
    if(action === 'encrypt'){
        preTag.id = "content-box1";
        preTag.textContent = "Upload any file to encrypt";
        pTag.id = "content-box2";
        previewSection.append(preTag,pTag);
        encryptPreview(file);
    }
    return document.getElementById("#main");
}

const homeNav = document.getElementById('nav');
homeNav.addEventListener('click' ,(e) => {
    if(e.target.tagName == 'A'){
        const action = e.target.dataset.action;
        if(action === 'home'){
           window.location.href = './index.html';
        }
        if(action === 'learn'){
            window.location.href = '';
        }
    }
});



const uploadButton = document.getElementById('upload-button');

uploadButton?.addEventListener('change',() => {

    let message;
    if(uploadButton.files.length === 0){
       return;
    }
    let file = uploadButton.files[0];
    if(uploadButton.parentElement.nextElementSibling.tagName === 'P'){
        decryptPreview(file);
    }else{
        encryptPreview(file);
    }
});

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
            document.getElementById('main').appendChild(link);
            link.id = "download";
            link.href = url;
            link.download = file.name;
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
      
        let plainText = AES_decrypt(message);
        const blob = new Blob([plainText], { type: 'text/plain' });
        const reader = new FileReader();
        reader.readAsText(blob);
        reader.addEventListener('load',() =>{
            contentBox2.textContent = reader.result;
            let url = URL.createObjectURL(blob);
            let link = document.createElement('a');
            link.innerText = "Download";
            document.getElementById('main').appendChild(link);
            link.id = "download";
            link.href = url;
            link.download = file.name;
        });
    });
}


