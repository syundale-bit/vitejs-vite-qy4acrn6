import { useState } from "react";

export default function App() {

  const [customer,setCustomer] = useState("");
  const [product,setProduct] = useState("사과");
  const [spec,setSpec] = useState("12과");
  const [qty,setQty] = useState(1);
  const [amount,setAmount] = useState("");
  const [sheetUrl,setSheetUrl] = useState("");
  const [autoSave,setAutoSave] = useState(false);

  const saveOrder = async () => {

    const order = {
      date:new Date().toISOString().slice(0,10),
      seller:"S.S",
      customer:customer,
      recipient:customer,
      product:product,
      grapeType:"",
      spec:spec,
      qty:qty,
      amount:amount,
      warehouse:"NANAM",
      memo:""
    };

    if(autoSave && sheetUrl){

      await fetch(sheetUrl,{
        method:"POST",
        headers:{
          "Content-Type":"text/plain"
        },
        body:JSON.stringify({
          mode:"append",
          order:order
        })
      });

    }

    alert("주문 저장 완료");
  };

  return (

    <div style={{padding:40,fontFamily:"sans-serif"}}>

      <h1>DUSH 주문 입력</h1>

      <div style={{marginBottom:20}}>
        <input
          placeholder="Google Script URL"
          value={sheetUrl}
          onChange={(e)=>setSheetUrl(e.target.value)}
          style={{width:400,height:40}}
        />

        <button
          onClick={()=>setAutoSave(!autoSave)}
          style={{marginLeft:10,height:40}}
        >
          {autoSave ? "자동저장 ON" : "자동저장 OFF"}
        </button>
      </div>

      <div>
        <input
          placeholder="고객명"
          value={customer}
          onChange={(e)=>setCustomer(e.target.value)}
          style={{height:40}}
        />
      </div>

      <br/>

      <div>
        <select
          value={product}
          onChange={(e)=>setProduct(e.target.value)}
          style={{height:40}}
        >
          <option>사과</option>
          <option>포도</option>
          <option>단호박</option>
        </select>
      </div>

      <br/>

      <div>
        <select
          value={spec}
          onChange={(e)=>setSpec(e.target.value)}
          style={{height:40}}
        >
          <option>12과</option>
          <option>16과</option>
          <option>18과</option>
          <option>24과</option>
          <option>36과</option>
        </select>
      </div>

      <br/>

      <div>
        <input
          type="number"
          value={qty}
          onChange={(e)=>setQty(Number(e.target.value))}
          style={{height:40}}
        />
      </div>

      <br/>

      <div>
        <input
          placeholder="금액"
          value={amount}
          onChange={(e)=>setAmount(e.target.value)}
          style={{height:40}}
        />
      </div>

      <br/>

      <button
        onClick={saveOrder}
        style={{height:45,fontSize:16}}
      >
        주문 저장
      </button>

    </div>

  );

}