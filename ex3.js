document.getElementById("myForm").addEventListener("submit", function(e) {
    e.preventDefault();
    let fname = document.getElementById("fname").value;
    let lname = document.getElementById("lname").value;
    let age = document.getElementById("age").value;
    const error = document.getElementById("error");
    const form = document.getElementById("myForm");
    const anim = document.getElementById("loader");
    const msg = document.getElementById("msg");
    const msg2 = document.getElementById("msg-2");
    const forbiddenPattern = /[,!\/123456789"]/;

    
    console.log(age);
    if (age <= 18 || age >= 80) {
        error.textContent = "Not Elligible"
        error.style.display = 'block';
        setTimeout(() => {
           error.textContent = ""
           error.style.display = 'none';
        }, 3000);
    }
    else if(forbiddenPattern.test(fname) || forbiddenPattern.test(lname)){
        console.log('fuck');
        error.textContent = "Forbidden Character"
        error.style.display = 'block';
        setTimeout(() => {
           error.textContent = ""
           error.style.display = 'none';
        }, 3000);

    }
    else {
        console.log("Sending");
        setTimeout(() => {
            form.style.display = "none";
            anim.style.display = 'block';
            msg.style.display = "block";

            setTimeout(() => {
                form.style.display = "none";
                anim.style.display = 'none';
                msg.style.display = "none";
                msg2.style.display = 'block';
                console.log("submitted");

                setTimeout(() => {
                    form.style.display = "flex";
                    anim.style.display = 'none';
                    msg.style.display = "none";
                    msg2.style.display = 'none';
                    form.reset();
                }, 3000);
            }, 3000);
        }, 0);
    }
})