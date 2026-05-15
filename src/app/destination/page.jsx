import DestiCard from "@/component/DestiCard";



const destinationPage = async () => {
  const res = await fetch("http://localhost:5000/destination");
  const destination = await res.json();
  return (
    <div>
      <h1>All destination</h1>
      <div className="grid grid-cols-3 gap-4 container mx-auto mt-5">
        {destination.map((item) => (
            <DestiCard key={item._id} item={item}></DestiCard>
        ))}
      </div>
    </div>
  );
};

export default destinationPage;
