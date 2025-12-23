document.getElementById('requestForm').addEventListener('submit', function(event) {
    event.preventDefault();
            
    if (!this.checkValidity()) {
        this.reportValidity();
        return;
    }
    
    const formData = new FormData(this);
    const jsonData = {};
    
    formData.forEach((value, key) => {
        jsonData[key] = value;
    });
    
    console.log(JSON.stringify(jsonData, null, 2));
    console.log(jsonData);
    
    window.location.href = '../RequestAccepted/index.html';
});