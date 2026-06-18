Ext.define('iPlusERP.model.WEIS510.LotTraceModel', {
  extend: 'Ext.data.TreeModel',

  fields: [
    { name: 'id', type: 'string' },
    { name: 'text', type: 'string' }, // 노드 표시명
    { name: 'MATERIAL_CODE', type: 'string' }, // 품목코드
    { name: 'MATERIAL_NAME', type: 'string' }, // 품목명
    { name: 'MATERIAL_SPEC', type: 'string' }, // 규격
    { name: 'MAT_LOT_INFO', type: 'string' }, // 투입품 LOT
    { name: 'PROD_LOT_INFO', type: 'string' }, // 생산품 LOT
    { name: 'PROD_DATE', type: 'date', dateFormat: 'Y-m-d' }, // 투입일
    { name: 'OUTPUT_QTY', type: 'number' }, // 투입량
    { name: 'PROD_QTY', type: 'number' }, // 생산량
    { name: 'LEVLE_SEQ', type: 'string' }, // 레벨
    { name: 'traceType', type: 'string' }, // 추적 구분 (input: 투입, output: 산출)
    { name: 'productType', type: 'string' }, // 제품 타입 (raw: 원자재, semi: 반제품, finish: 완제품)
  ],
});
