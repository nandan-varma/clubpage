import React from 'react';
import { Row, Col } from 'reactstrap';

import contentData from '../utils/contentData';

const Content = () => (
  <div className="next-steps " data->
    <h2 className=" text-center" data->
      FAQ
    </h2>
    <Row className="d-flex justify-content-between" data->
      {contentData.map((col, i) => (
        <Col key={i} md={5} className="mb-4">
          <h6 className="no-text-decor mb-3">
              {col.title}
          </h6>
          <p>{col.description}</p>
        </Col>
      ))}
    </Row>
  </div>
);

export default Content;
