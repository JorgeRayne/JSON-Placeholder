function ListItem({ item }) {
  const fetchItem = JSON.stringify(Object.entries(item));
  // console.log(fetchItem)

  // const fetchItem =[
  //   ["id",10],
  //   ["name","Clementina DuBuque"],
  //   ["username","Moriah.Stanton"],
  //   ["email","Rey.Padberg@karina.biz"],
  //   ["address",{"street":"Kattie Turnpike","suite":"Suite 198","city":"Lebsackbury","zipcode":"31428-2261","geo":{"lat":"-38.2386","lng":"57.2232"}}],["phone","024-648-3804"],["website","ambrose.net"],["company",{"name":"Hoeger LLC","catchPhrase":"Centralized empowering task-force","bs":"target end-to-end models"}]]

  return (
    <li>
      <p>{fetchItem}</p>
    </li>
  );
}

export default ListItem;