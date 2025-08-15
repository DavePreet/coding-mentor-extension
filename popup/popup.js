const saveBtn=document.getElementById("save-key-btn");
const apiKeyInput=document.getElementById("api-key-input");
const msgDiv=document.getElementById("message");

function showMessage(text,type){
    msgDiv.textContent=text;
    msgDiv.className=`message ${type}`; // like message success or failure
}

saveBtn.addEventListener('click',()=>{
    // trim is usefull for space handling
    const apiKey=apiKeyInput.value.trim();

    if(!apiKey){
        showMessage('Api key require!!','error');
        return;
    }

    chrome.storage.sync.set({geminiApiKey:apiKey},()=>{
        showMessage('API key saved successfully!','success');
        apiKeyInput.value=''; // clear input field
    });
});

chrome.storage.sync.get('geminiApiKey', (data)=>{
    if(data.geminiApiKey){
       showMessage('API key Already loaded successfully!','success');
    }
});