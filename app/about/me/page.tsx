import React, { FC } from 'react';

const getServiceData = async (): Promise<string> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve('Service Data');
    }, 5000);
  });
}

const MePage: FC = async () => {
  const data = await getServiceData();
  console.log(data);
  return (
    <div>
      <div>MePage {data}</div>
    </div>
  );
};

export default MePage;