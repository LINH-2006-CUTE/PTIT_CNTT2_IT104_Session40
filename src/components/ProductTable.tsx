import React, { useEffect, useState } from "react";
import { Table, Button, Modal, Form, Input, Upload } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../app/store";
import { fetchProducts, addProductThunk } from "../features/product/productThunks";
import { removeProduct } from "../features/product/productSlice";

export default function ProductTable() {
  const dispatch = useDispatch<AppDispatch>();
  const { products } = useSelector((state: RootState) => state.product);
  const [isModalVisible, setIsModalVisible] = useState(false);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleAdd = (values: any) => {
    dispatch(
      addProductThunk({
        name: values.name,
        price: Number(values.price),
        status: values.status,
        imageFile: values.imageFile.file.originFileObj,
      })
    );
    setIsModalVisible(false);
  };

  return (
    <div>
      <Button type="primary" onClick={() => setIsModalVisible(true)}>
        Thêm sản phẩm
      </Button>

      <Table
        dataSource={products}
        columns={[
          { title: "Tên", dataIndex: "name" },
          { title: "Giá", dataIndex: "price" },
          {
            title: "Ảnh",
            dataIndex: "image",
            render: (url) => <img src={url} alt="" style={{ width: 60 }} />,
          },
          {
            title: "Xóa",
            render: (_, record) => (
              <Button danger onClick={() => dispatch(removeProduct(record.id))}>
                Xóa
              </Button>
            ),
          },
        ]}
        rowKey="id"
      />

      <Modal open={isModalVisible} onCancel={() => setIsModalVisible(false)} footer={null}>
        <Form onFinish={handleAdd} layout="vertical">
          <Form.Item name="name" label="Tên sản phẩm" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="price" label="Giá sản phẩm" rules={[{ required: true }]}>
            <Input type="number" />
          </Form.Item>
          <Form.Item name="status" label="Trạng thái" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="imageFile" label="Ảnh" rules={[{ required: true }]}>
            <Upload beforeUpload={() => false} maxCount={1}>
              <Button icon={<UploadOutlined />}>Chọn ảnh</Button>
            </Upload>
          </Form.Item>
          <Button htmlType="submit" type="primary">
            Lưu
          </Button>
        </Form>
      </Modal>
    </div>
  );
}
