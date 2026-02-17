export function checkHeadings(str){
    return /^(\*)(\*)|(.*)\*$/.test(str);
}

export function replaceHeadings(str){
    return str.replace(/^(\*)(\*)|(\*)$/g,'');
}