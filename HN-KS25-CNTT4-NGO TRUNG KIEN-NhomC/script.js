let patientList = [
  {
    id: 1,
    name: "Lê Văn A",
    phoneNumber: "0878767651",
    bloodPressure: 140,
    rate: "Huyết áp cao",
  },
  {
    id: 2,
    name: "Lê Văn B",
    phoneNumber: "	0878717651",
    bloodPressure: 80,
    rate: "Huyết ấp thấp",
  },
];

let currentId = patientList[patientList.length - 1].id + 1;

// save
const saveList = () => {
  localStorage.setItem("patientList", JSON.stringify(patientList));
};
patientList = JSON.parse(localStorage.getItem("patientList")) || [];
saveList();

// rate
const rateBloodPressure = (bloodPressure) => {
  if (bloodPressure >= 140) {
    return "Huyết áp cao";
  } else if (bloodPressure >= 90) {
    return "Huyết áp ổn định";
  } else {
    return "Huyết áp thấp";
  }
};
// clear form
const clearForm = () => {
  nameElement.value = "";
  nameElement.value = "";
  bloodPressureElement.value = "";
};

// get element
let tbody = document.querySelector("#listPatient");
let nameElement = document.querySelector("#patientName");
let phoneNumberElement = document.querySelector("#patientPhone");
let bloodPressureElement = document.querySelector("#blood-pressure");

// render

const renderList = () => {
  if (patientList.length === 0)
    return (tbody.innerHTML = `<p>Chưa có bệnh nhân nào</p>`);

  let text = "";
  patientList.forEach(
    (element) =>
      (text += `<tr>
              <td>${element.id}</td>
              <td>${element.name}</td>
              <td>${element.phoneNumber}</td>
              <td>${element.bloodPressure}</td>
              <td>${element.rate}</td>
            </tr>`),
  );
  tbody.innerHTML = text;
};
renderList();

// validation
const validation = () => {
  if (
    nameElement.value.trim() === "" ||
    phoneNumberElement.value.trim() === "" ||
    bloodPressureElement <= 0
  )
    return false;
  return true;
};

// add
const addPatient = () => {
  if (!validation()) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Không được để trống",
      footer: '<a href="#">Why do I have this issue?</a>',
    });
    return;
  } else {
    let newObj = {
      id: currentId++,
      name: nameElement.value,
      phoneNumber: phoneNumberElement.value,
      bloodPressure: bloodPressureElement.value,
      rate: rateBloodPressure(bloodPressureElement.value),
    };
    patientList.push(newObj);
    saveList();
    renderList();
    clearForm();
  }
};
