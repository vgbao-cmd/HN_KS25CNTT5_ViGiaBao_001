const menu = [
    { id: "1", name: "Súp cua", price: 40.000, type: "Appetizer" },
    { id: "2", name: "Cơm rang", price: 50.000, type: "Main course" },
    { id: "3", name: "Dưa hấu", price: 30.000, type: "Dessert" },
    { id: "4", name: "Tôm chiên", price: 40.000, type: "Main course" },
    { id: "5", name: "Rau xào", price: 35.000, type: "Main course" }
];
let choice;
    do {
    choice = +prompt(`==== MENU ====
    1.Show Menu
    2.Add Menu
    3.Delete Menu
    4.Update Menu
    5.Find Menu
    6.filter dishes by type
    7.Sum Bill 
    8.Sort Dishes By Price 
    9.Search for food by price range
    10.Exit
    `);

    switch (choice) {
        case 1:
            alert(` 
         id: 1 name: Súp cua, price: 40.000, type: Appetizer 
         id: 2 name: Cơm rang, price: 50.000, type: Main course 
         id: 3 name: Dưa hấu, price: 30.000, type: Dessert 
         id: 4 name: Tôm chiên, price: 40.000, type: Main course 
         id: 5 name: Rau xào, price: 35.000, type: Main course`)
            break;
        case 2:
            addMenu();
            break;
        case 3:
            deleteMenu();
            break;
        case 4:
            updateMenu();
            break;
        case 5:
            
            break;
        case 6: 
          
            break ;
        case 7: 
          
            break ; 
        case 8: 
          
            break ;
        case 9: 
          
            break ;
        case 10: 
            alert("Bạn đã thoát chương trình thành công !!!"); 
            break; 
        default:
            alert("Vui lòng nhập lại dữ liệu!!!"); 
            break;
    }

} while (choice !== 10);
function addMenu() {

    let newId, newName, newPrice, newType;

    do {
        newId = prompt("Enter ID:");
        if (!newId) alert("Không được để trống");
        else if (menu.some(function(m){ return m.id === newId; }))
            alert("ID đã tồn tại");
    } while (!newId || menu.some(function(m){ return m.id === newId; }));

    do {
        newName = prompt("Nhập tên");
        if (!newName) alert("Không được để trống");
    } while (!newName);

    do {
        newPrice = +prompt("Nhập giá:");
        if (isNaN(newPrice) || newPrice < 0)
            alert("Giá không hợp lệ");
    } while (isNaN(newPrice) || newPrice < 0);

    do {
        newType = prompt("Nhập loại thức ăn (Appetizer/Main course/Dessert)");
        if (!newType || (newType !== "Appetizer" && newType !== "Main course" && newType !== "Dessert"))
            alert("Chỉ được nhập Appetizer/Main course/Dessert");
    } while (!newType || (newType !== "Appetizer" && newType !== "Main course" && newType !== "Dessert"));

    menu.push({
        id: newId,
        name: newName,
        price: newPrice,
        type: newType
    });

    alert("Thêm món ăn thành công!");
}

function deleteMenu() {

    let id = prompt("Nhập ID cần xóa");
    let del = menu.find(function(m){ return m.id === id; });

    if (!m) {
        alert("Không tìm thấy món ăn");
        return;
    }else{
        alert("Xóa thành công")
    }
}

function updateMenu() {

    let id = prompt("Nhập ID cần cập nhật");
    let index = menu.findIndex(function(m){ return m.id === id; });

    if (index === -1) {
        alert("Không tìm thấy sinh viên");
        return;
    }

    menu[index].name = prompt("Tên mới") || menu[index].name;
    menu[index].price = +prompt("Giá mới") || menu[index].price;

    let newType = prompt("Loại món ăn mới (Appetizer/Main course/Dessert)");
    if (newStatus === "Appetizer" || newStatus === "Main course" || newStatus === "Dessert") {
        menu[index].status = newStatus;
    }
    alert("Cập nhật thành công!")
}
