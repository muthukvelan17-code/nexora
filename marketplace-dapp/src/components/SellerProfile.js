import React, { useEffect, useState } from "react";

export default function SellerProfile({ contract, seller }) {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    if (!contract || !seller) return;

    const loadProfile = async () => {
      try {
        const res = await contract.getSeller(seller);
        setProfile({
          address: res[0],
          country: res[1],
          city: res[2],
          listings: Number(res[3]),
          sales: Number(res[4]),
        });
      } catch (err) {
        console.error("Seller profile not found");
      }
    };

    loadProfile();
  }, [contract, seller]);

  if (!profile) return null;

  return (
    <div className="glass p-4 mt-4 text-sm">
      <h3 className="font-semibold mb-2">Seller Profile</h3>
      <p><strong>Country:</strong> {profile.country}</p>
      <p><strong>City:</strong> {profile.city}</p>
      <p><strong>Total Listings:</strong> {profile.listings}</p>
      <p><strong>Total Sales:</strong> {profile.sales}</p>
    </div>
  );
}
