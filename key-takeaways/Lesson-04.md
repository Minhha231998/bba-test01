# Ghi Chú Buổi Học - Lesson 4: Javascript Continue

## 1. Phạm vi (scope) của biến
* **Định nghĩa:**
  *  Scope xác định nơi mà biến có thể truy cập
  *  Javascript có 3 scope chính: Block scope, function scope và global scope
* **Block scope**
  * Biến được khai báo trong cặp ngoặc nhọn
  * Var:** Không bị giới hạn bởi cặp ngoặc nhọn
  * let/const: Bị giới hạn bởi cặp ngoặc nhọn
  * Ví dụ:
  ```javascript
  if(true){
    var varVariable = "var không có block scope";
    let letVariable = "let có block scope";
    const constVariable = "const có block scope";
  };
  console.log(varVariable); //in ra giá trị của biến
  console.log(letVariable); // undefined
  console.log(constVariable); // undefined
  ```
* **Function Scope**
  * Biến được khai báo trong 1 hàm
  * Cả var/let/const ra ngoài hàm đều sẽ trả undefined
  * Ví dụ:
  ```javascript
  function myFunction(){
    var functionScope =  "chỉ có thể truy cập trong hàm này";
    let alsoFunctionScope = "Tương tự";
    console.log(functionScope); // Ok in ra được
  };
  console.log(alsoFunctionScope); // Không in được, undefined
  ```
* **Global**
  * Biến được khai báo ở 1 dòng code tự do, không nằm trong khối hay hàm
  * Ví dụ
  ```javascript
  var globalVar = "Tôi là biến toàn cục";
  let alsoGlobalVar = "Tôi cũng vậy";
  function testFunction(){
    console.log(globalVar); //in ra giá trị của globalVar
    console.log(alsoGlobalVar); // in ra giá trị của alsoGlobalVar
  };
  ```
## 2. Break và Continue
* **Break**
  * Dùng để thoát khỏi vòng lặp ngay lập tức
  * Ví dụ
  ```javascript
  // Thoát khi tìm thấy giá trị
  for (let i = 0; i < 10; i++){
    if ( i === 5 ){
        break; //thoát khỏi vòng lặp ngay lập tức
    }
    console.log(i);
  };
  // Output: 0, 1, 2, 3, 4

  const numbers = [1, 3, 8, 7, 9, 11];
  let firstEven = null
  for (let num of numbers){
    if (num % 2 === 0){
        firstEven = num;
        break; //Dừng vòng lặp ngay lập tức
    };
  };
  console.log(firstEven) // In ra 8
  ```
* **Continue**
  * Dùng để bỏ qua phần còn lại của vòng lặp hiện tại và
  chuyển qua vòng lặp tiếp theo
  * Ví dụ
  ```javascript
  // Bỏ qua số chẵn
  for (let i = 0; i < 10; i++){
    if (i % 2 === 0){
        continue; //bỏ qua số chẵn
    };
    console.log(i) // in ra 1 3 5 7 9
  };

  // Ví dụ thực  tế hơn
  const scores = [81, 92, 78, 95, 60, 88];
  console.log("Điểm >= 80: ");
  for (let i = 0; i <= scores.length; i++){
    const score = scores[i];
    if (score < 80){
        continue; //Bỏ qua các giá trị nhỏ hơn 80
    };
  }
  console.log("Điểm >= 80: ${score}");  // trả về 81, 92, 95, 88
  ```
## 3. Câu điều kiện nâng cao
* **Câu điều kiện if..else**
  * Thực thi code khác nhau cho các trường hợp true hoặc false:
  * Ví dụ:
  ```Javascript
  let score = 75

  if (score >= 60){
    console.log("bạn đã đỗ");
    }
    else {
      console.log("bạn cần học lại")
    };
  ```
* **Câu điều kiện if...else if..else**
  * Dùng để kiểm tra nhiều điều kiện theo thứ tự
  * Ví dụ
  ```javascript
  let score = 85;
  if (score >= 90){
    console.log("Xuất sắc");
  } else if (score >= 80){
    console.log("Giỏi");
  } else if (Score >= 60){
    console.log("Khá");
  } else if (Score >= 50){
    console.log ("Trung bình")
  } else {
    console.log ("Trượt")
  };
  ```
* **Ternary operator - Toán tử điều kiện**
  * Cách viết ngắn gọn cho if..else đơn giản
  * ví dụ:
  ```javascript
  let age = 21;
  let oldEnough = (age >= 18) ? "old enough" : "not old enough";
  console.log (oldEnough);
  ```
  * Toán tử điều kiện cũng có thể có nhiều điều kiện cùng lúc:
  ```javascript
  let score = 70
  let grade = (score >= 90) ? "Xuất sắc"
              (score >= 70) ? "Khá"
              (score >= 50) ? "Trung bình" : "Fail"
  ```
* **Vòng lặp nâng cao**
  * for...in loop: dùng để duyệt qua các thuộc tính của 1 object
  * Ví dụ:
  ```javascript
  // Với object
  const person = {
    name: "John",
    age: "30",
    city: "Hanoi"
  };

  for (let key in person){
    console.log(key + ": " + person[key])
  }
  /* kết quả trả về:
  name: John
  age: 30
  city: Hanoi */
  ```
 * **forEach**
   * forEach method là 1 method của array để thực thi một function cho mỗi phần tử. Lưu ý, khi sử dụng forEach thì không thể sử dụng break và continue
   * Ví dụ:
   ```javascript
   const number = [1, 2, 3, 4, 5];
   number.forEach(function(value)){
    console.log(value);
   }
   /* Tạo 1 array tên là number chứa các giá trị từ 1 đến 5.
   sử dụng method forEach lên array number đó.
   Khi đó function ở bên trong forEach sẽ lần lượt thay giá trị của các phần tử bên trong array vào làm param và sử dụng chúng cho đoạn  code được thực thi của function.
   Kết quả nhận được:
   1
   2
   3
   4
   5*/
   ```
## 4. Utils function
- Utils function = tiện ích
- Là các hàm số có sẵn của javascript, giúp việc code trở nên thuận tiện hơn và gọn hơn
- Trong bài này, chúng ta sẽ học 2 loại utils function thường được sử dụng là:
  * string utils: Các hàm xử lý chuỗi
  * array utils: Các hàm xử lý mảng
### Utils function - string
- Tổng quan các thao tác:
  * Bỏ qua khoảng trắng: 
    * Dùng hàm trim(): Bỏ khoảng trắng hai đầu
    * trimStart(): Bỏ khoảng trắng bên trái
    * trimEnd(): Bỏ khoảng trắng bên phải
  ```javascript
  let text = "    hello world    ";
  //trim() - bỏ khoảng trắng hai đầu
  console.log(text.trim());
  // kết quả: "hello world"

  // trimStart() - bỏ khoảng trắng bên trái
  console.log(text.trimStart());
  // keets quả: "hello world    "

  // trimEnd() - bỏ khoảng trắng bên phải
  console.log(text.trimEnd());
  //kết quả: "    hello world"
  ```
  *  Chuyển đổi chữ hoa -> chữ thường và ngược lại
    * Chữ hoa sang chữ thường: toLowerCase()
    * Chữ thường sang chữ hoa: toUpperCase()
    ```javascript
    let str = "javaScript";
    
    console.log(str.toLowerCase()); // in ra javascript
    
    console.log(str.toUpperCase()); // in ra JAVASCRIPT
    ```
  * Kiểm tra chuỗi có bao gồm chuỗi con hay không
    * Dùng hàm includes để kiểm tra
    ```javascript
    let text = "hello world";
    
    //kiểm tra chuỗi có chứa chuỗi con không
    console.log(text.includes("hello")); // in ra true
    
    console.log(text.includes("javascript")); // in ra false

    // Phân biệt chữ hoa, chữ thường
    console.log(text.includes("world")); // in ra true

    console.log(text.includes("HELLO")); // in ra false
    ```
  * Tách chuỗi thành các phần
    * Dùng hàm split để cắt chuỗi
    ```javascript
    let text = "hello world javascript";

    // Cắt chuỗi theo khoảng trắng
    console.log(text.split(" "));
    // in ra ["hello", "world", "javascript"]

    // cắt email và email domain
    let email = "jakenguyen@gmail.com";

    console.log(text.split("@"));
    // in ra ["jakenguyen", "gmail.com"]

    // cắt chuỗi liên quan đến ngày tháng
    let date = "02-03-1998";
    console.log(date.split("-"));
    // in ra ["02", "03", "1998"]
    ```
  * Thay thế kí tự trong chuỗi
    * Sử dụng hàm replace để thay thế kí tự trong chuỗi
    ```javascript
    let text = "Hello World";
    
    // Thay thế chuỗi con
    console.log(text.replace("World", "Javascript"));
    // In ra "Hello Javascript"
    ```
### Array utils
* Tổng quan các loại thao tác với Array
  * Thêm phần tử vào mảng: push, unshift, splice
  ```javascript
  let arr = [1, 2, 3];

  // Thêm phần tử vào cuối: push()
  arr.push(4);
  console.log(arr); // kết quả: [1, 2, 3, 4]

  // Thêm phần tử vào đầu: unshift()
  arr.unshift(0);
  console.log(arr); // kết quả [0, 1, 2, 3, 4]

  // splice có thể dùng để xóa, hoặc thêm phần tử vào giữa, hoặc làm cả 2 cùng lúc
  // xóa
  let traiCay = [cam, tao, xoai, mit];

  console.log(traiCay.splice(1, 2));
  /* khi đó, traiCay bị xóa mất 2 phần tử tính từ vị trí thứ nhất -> táo và xoài bị xóa
  -> kết quả in ra được là [cam, mit] */

  // thêm phần tử mới vào giữa
  traiCay.splice(2, 0 , "Dua Hau");

  console.log(traiCay);
  /* kết quả [cam, mit, Dua Hau] vì chúng ta không xóa phần tử nào, kèm theo đó là thêm Dua Hau vào vị trí index số 2 của array */

  // Thay thế phần tử (vừa xóa, vừa thêm mới)

  traiCay.splice(1, 1, "kiwi");
  
  console.log(traiCay);
  /* kết quả in ra: [cam, kiwi, Dua Hau] vì mit đã bị xóa khỏi mảng và thay thế bởi kiwi
  ```
  * Xóa phần tử khỏi mảng: pop, shift, splice
    * Xóa ở cuối ta dùng pop()
    ```javascript
    let numbers = [1, 2, 3, 4];
    
    console.log(numbers.pop());
    // kết quả in ra [1, 2, 3]
    ```
    * Xóa ở đầu ta dùng shift()
    ```javascript
    let numbers = [1, 2, 3, 4];

    console.log(numbers.shift());
    // kết quả in ra [2, 3, 4]
    ```
    * Xóa ở vị trí bất kì ta dùng splice
    ```javascript
    let numbers = [1, 2, 3, 4]

    numbers.splce(1, 1) // xóa 1 phần tử ở vị trí index số 1

    console.log(numbers) // in ra [1, 3, 4] vì 2 đã bị xóa
    ```
  * Tìm kiếm: find, filter
    * Trả về phần tử đầu tiên hợp lệ: find()
    ```javascript
    const numbers = [1, 2, 3, 4, 5, 6, 7]

    // find() - trả về phần tử đầu tiên trên 3
    let first = numbers.find(num => num > 3);

    console.log(first); // in ra 4
    ```
    * Trả về tất cả các phần tử hợp lệ
    ```javascript
    // Trả về tất cả các phần tử lớn hơn 2
    let all = numbers.filter(num => num > 2);
    console.log(all) // in ra [3, 4, 5, 6, 7]
    ```
  * Biến đổi mảng: map
    * tạo mảng mới bằng cách áp dụng hàm map() lên từng phần tử của mảng gốc. Trả về mảng mới có cùng độ dài
    * Ví dụ
    ```javascript
    let numbers = [1, 2, 3, 4, 5];

    // nhân đôi mỗi phần tử với 2
    let doubled = numbers.map(num => num * 2);
    
    console.log(doubled) // in ra [2, 4, 6, 8, 10]
    ```
  * Sắp xếp mảng: sort(a, b)
  ```javascript
  let numbers = [40, 100, 1, 5, 25, 10];

  // Sắp xếp tăng dần
  numbers.sort((a, b) => a - b);
  console.log(numbers); // in ra [1, 5, 10, 25, 40, 100]

  // Sắp xếp giảm dần
  numbers.sort((a, b) => b - a);
  console.log(numbers); // in ra [100, 40, 25, 10, 5, 1]
  ```

  
