import React from "react";
import { Card, Row, Col, Button } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import "../styles/UserCard.css";

export default function UserCard({ user, onEdit, onDelete }) {
  const avatarUrl = `https://avatars.dicebear.com/v2/avataaars/${encodeURIComponent(
    user.username
  )}.svg?options[mood][]=happy`;

  return (
    <Card className="user-card" hoverable>
      <Row gutter={16} align="middle" className="user-card-content">
        <Col xs={6} sm={6} md={6} lg={4}>
          <img src={avatarUrl} alt={user.username} className="avatar-img" />
        </Col>
        <Col xs={18} sm={18} md={18} lg={20}>
          <h4 className="user-name">{user.name}</h4>
          <div className="user-meta">
            @{user.username} • {user.company?.name}
          </div>
          <div className="user-contact">
            {user.email} • {user.phone}
          </div>
          <div className="card-actions">
            <Button
              type="default"
              icon={<EditOutlined />}
              onClick={() => onEdit(user)}
            >
              Edit
            </Button>
            <Button
              danger
              icon={<DeleteOutlined />}
              onClick={() => onDelete(user.id)}
            >
              Delete
            </Button>
          </div>
        </Col>
      </Row>
    </Card>
  );
}
