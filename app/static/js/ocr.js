async function ocrOutput(imageFile) {

    const formdata = new FormData()
    formdata.append('file', imageFile)

    try{
        console.log("BEFORE DATA")
        const response = await fetch("/ocr-to-latex", {
            method: "POST",
            body: formdata
        });

        const data = await response.text()
        const fixedLatex = data.replace(/\\\\/g, '\\').replaceAll('"', ' ')

        if(data){
            return fixedLatex;
        } else {
            return data.error || 'OCR failed';
        }
                
    } catch (error) {
        return "Error: " + error.message;
     }
}