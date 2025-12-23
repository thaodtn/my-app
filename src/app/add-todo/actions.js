"use server"; //bắt buộc phải khai báo use server

//prevState là giá trị state trước đó của form được truyền bởi useActionState
//formData là dữ liệu client gửi về server
export async function addTodo(prevState, formData) {
    const todo = formData.get('todo');
    console.log("cong viec moi dc them: ",todo);
    console.log("prevState:", prevState);
    return {
        message: `Cong viec ${todo} da duoc them thanh cong`, 
        success: true,
        counter: prevState.counter + 1};
}