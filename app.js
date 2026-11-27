async function getfact() {
    let response=await fetch('https://meowfacts.herokuapp.com/');
    let final_response=await response.json()
    document.getElementById('box').innerText=final_response.data[0]
    console.log(final_response.data[0])
}
