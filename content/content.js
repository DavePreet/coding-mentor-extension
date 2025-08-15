function waitForLoading(){
    if(document.readyState=== 'loading'){
        document.addEventListener('DOMContentLoaded', () => {
            initializeMentor();
        });
    }else{
        initializeMentor(); 
    }
}

function initializeMentor(){
    console.log('Mentor is loading...');

    // now check for the website LC or GFG
    const isLeetCode=window.location.hostname.includes('leetcode.com');
    const isGFG=window.location.hostname.includes('geeksforgeeks.org');

    if(isLeetCode || isGFG){
        console.log('Our target Detected!');
        addAskAIButton();
    }
}


function addAskAIButton(){
    console.log('Adding Ask AI button...');
}

waitForLoading();