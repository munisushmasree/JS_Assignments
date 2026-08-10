"use strick";
const defaultSettings = {theme: "light",notifications:{ email: true, sms: false}};
const userPreferences = {theme: "dark", notifications: { sms: true}};
const finalSettings = Object.assign({},defaultSettings,userPreferences);
console.log("===== Final Settings =====");
console.log(finalSettings);
console.log(finalSettings.notifications);
//Object.assign() performs a shallow copy
//copies the userPreferences and change in the defaultSettings by usingthe assign method
// It will replace in the defaultSettings wont create another object
const fixedSettings = Object.assign({},defaultSettings,userPreferences,{
    notifications:{...defaultSettings.notifications,...userPreferences.notifications}});
console.log(fixedSettings);
console.log(fixedSettings.notifications);
Object.freeze(fixedSettings);
try{
    fixedSettings.theme ="blue";
}catch(error){
    console.log(error.message);
}
fixedSettings.theme = "red";//freeze the object will apply it is not a nested object it cannot change the value
console.log(fixedSettings)
console.log("===== freeze not apply for nested object ====")
fixedSettings.notifications.sms = false;//freeze here not apply because here the nested object we are changing so not apply
console.log(fixedSettings);