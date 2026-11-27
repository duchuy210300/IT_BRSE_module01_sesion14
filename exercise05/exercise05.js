let student = [];
function addStudent(name,age){
    student.unshift({
        id : Math.floor(Math.random()*899 + 101),//id chạy từ 101->999
        name : name,
        age : age,
    })
}
while(true){
    let name = prompt("Nhập tên học sinh mới ");
if(name === null){
    alert("Bạn đã hủy nhập--->Đã kết thúc thap tác nhập");
    break;
}else if(name.trim() === ""){
    alert("Tên không được để trống --->Đã kết thúc thap tác nhập");
    break;
}else{ name =name.trim()};

let age = parseInt(+prompt("Số tuổi của học sinh mới là"));
if(age <= 0 || age > 120 || isNaN(age)){
    alert("Số tuổi của bạn nhập không hợp lý(tuôit từ 1 đén 120)");
    break;
};
addStudent(name,age);

};
for(let index in student){
    console.log(student[index]);
};
function deletedStudent(id){
    for(let index in student){
        if(student[index].id === id){
            student.splice(index, 1);
            console.log("Đã xóa học sinh có id:"+ id);
            return;
        }
        }
        alert(`id cần xóa kh tồn tại`);

};
let deleteId = parseInt(+prompt("Nhập id mà bạn muốn xóa"))
if(deleteId < 101|| deleteId > 999 || isNaN(deleteId)){
    alert("Số ID học sinh của bạn nhập không hợp lý(id từ 101 đén 999)");
}else{ deletedStudent(deleteId);}
console.log(`Danh sách sau khi xóa:`,student);
