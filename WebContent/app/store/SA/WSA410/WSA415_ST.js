/***************************************************************************
 * 프로그램명 : 영업관리 > 출고관리 > PackingList등록
 * 파  일  명 : WSA415_ST
 * 작  성  자 : 김유진
 * 작  성  일 : 
 * 테  이  블 : 
 * 참조 테이블: 
 * 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : PackingList등록 store
 ***************************************************************************/
Ext.define('iPlusERP.store.SA.WSA410.WSA415_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.WSA415',

  stores: {
    // 상단 그리드
    storeShipOrderList: {
      autoLoad: false,
      fields: [
        {
          name: 'DELIVERY_DATE',
          type: 'date',
          dateWriteFormat: 'Ymd',
          dateReadFormat: 'Ymd',
        }, // 납기일
        {
          name: 'SHIP_REQ_DATE',
          type: 'date',
          dateWriteFormat: 'Ymd',
          dateReadFormat: 'Ymd',
        }, // 출고요청일
        {
          name: 'ORDER_DATE',
          type: 'date',
          dateWriteFormat: 'Ymd',
          dateReadFormat: 'Ymd',
        }, // 출고요청일
        { name: 'ORDER_QTY', type: 'number' },
        { name: 'BOX_QTY', type: 'number' },

        { name: 'BOX_ABLE_QTY', type: 'number' },
        { name: 'NOW_QTY1', type: 'number' },
        { name: 'PRE_PACKING_QTY', type: 'number' },
        { name: 'NOW_QTY2', type: 'number' },
        { name: 'ORDER_PRICE', type: 'number' },
        { name: 'PRE_PACKING_QTY2', type: 'number' },
        { name: 'PACKING_QTY2', type: 'number' },
        { name: 'ORDER_TAX_AMOUNT', type: 'number' },
        { name: 'NOW_QTY2', type: 'number' },
        { name: 'SHIPPED_QTY', type: 'number' },
        { name: 'CHANGE_CNT', type: 'number' },

        { name: 'DIVIDED', type: 'bool' }, // k/d
        { name: 'TAXBILL_FLAG', type: 'bool' }, // 부가세
        { name: 'PROD_END_FLAG', type: 'bool' }, // 생산완료
        { name: 'SELECT', type: 'bool' },
        { name: 'DELETE', type: 'bool' }, // k/d
      ],
      proxy: {
        type: 'ajax',
        api: {
          read: Ext.manifest.api_url + '/com/SA/WSA410/jvWSA415_01_LIST',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    // Packing List 등록
    storeRegPackingList: {
      autoLoad: false,
      fields: [
        {
          name: 'PACKING_DATE',
          type: 'date',
          dateWriteFormat: 'Ymd',
          dateReadFormat: 'Ymd',
        }, // 패킹일
        { name: 'DELETE', type: 'bool' }, // k/d
        { name: 'BOX_QTY', type: 'number' },
        //	{ name: 'PACKING_NO', type: 'number' },
        { name: 'PRE_PACKING_QTY2', type: 'number' },
        { name: 'PACKING_QTY2', type: 'number' },
        { name: 'BOX_QTY2', type: 'number' }, // BOX 수량
        { name: 'CT_NO', type: 'string' },
        { name: 'BOX_SIZE', type: 'string' },
        { name: 'BOX_WEIGHT', type: 'string' },
        { name: 'BIGO', type: 'string' },
        { name: 'INSPECT_REQ_FLAG', type: 'bool' }, //출하검사요청
      ],
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA415_01_IUD',
          read: Ext.manifest.api_url + '/com/SA/WSA410/jvWSA415_01_LIST',
          update: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA415_01_IUD',
          destroy: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA415_01_IUD',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
        writer: {
          type: 'json',
          writeAllFields: true,
          encode: true,
          rootProperty: 'data',
        },
      },
    },

    // [tab 2] => Packing List 현황
    storePackingList: {
      autoLoad: false,
      fields: [
        {
          name: 'PACKING_DATE',
          type: 'date',
          dateWriteFormat: 'Ymd',
          dateReadFormat: 'Ymd',
        }, // 패킹일
        {
          name: 'SHIPPING_DATE',
          type: 'date',
          dateWriteFormat: 'Ymd',
          dateReadFormat: 'Ymd',
        }, //출고요청일
        {
          name: 'INSPECT_DATE',
          type: 'date',
          dateWriteFormat: 'Ymd',
          dateReadFormat: 'Ymd',
        }, //검사일
        {
          name: 'OPTIME',
          type: 'date',
          dateWriteFormat: 'YmdHis',
          dateReadFormat: 'YmdHis',
        }, // 패킹일
        {
          name: 'OPTIME2',
          type: 'date',
          dateWriteFormat: 'YmdHis',
          dateReadFormat: 'YmdHis',
        }, // 패킹일
        {
          name: 'SHIP_REQ_DATE',
          // type: 'date',
          // dateWriteFormat: 'Ymd',
          // dateReadFormat: 'Ymd',
        }, // 출고요청일
        { name: 'CHECK', type: 'bool' }, // k/d
        { name: 'BOX_QTY', type: 'number' },
        //	{ name: 'PACKING_NO', type: 'number' },
        { name: 'PRE_PACKING_QTY2', type: 'number' },
        { name: 'PACKING_QTY2', type: 'number' },
        { name: 'BOX_QTY', type: 'number' }, // BOX 수량
        { name: 'CT_NO', type: 'string' },
        { name: 'BOX_SIZE', type: 'string' },
        { name: 'BOX_WEIGHT', type: 'string' },
        { name: 'BIGO', type: 'string' },

        { name: 'CHECK', type: 'bool' }, //선택
        { name: 'INSPECT_REQ_FLAG', type: 'bool' }, //출하검사요청
        { name: 'DELETE_CHECK', type: 'bool' }, //삭제

        { name: 'GD_FLAG1', type: 'bool' }, // 품명
        { name: 'GD_FLAG2', type: 'bool' }, // 수량
        { name: 'GD_FLAG3', type: 'bool' }, // 성적서
        { name: 'BAR_CODE_PRINT_LAST_TIME', type: 'date', dateReadFormat: 'YmdHis' }, // 바코드출력일
      ],
      proxy: {
        type: 'ajax',
        api: {
          //create: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA415_02_IUD',
          read: Ext.manifest.api_url + '/com/SA/WSA410/jvWSA415_03_LIST',
          //update: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA415_02_IUD',
          //destroy: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA415_02_IUD'
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
        writer: {
          type: 'json',
          writeAllFields: true,
          encode: true,
          rootProperty: 'data',
        },
      },
    },

    // 선택사항 => 사업장 cbo
    cboStorePlantCode: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        extraParams: {
          CODE_ID1: '132', //301
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    // 선택사항 => 수주구분 cbo
    cboStoreOrderGbn: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_01_COMBO_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    // 선택사항 => 수주상태 cbo
    cboStoreOrderStatus: {
      data: [
        { CODE_ID: '0', CODE_NAME: '미정' },
        { CODE_ID: '1', CODE_NAME: '확정' },
        { CODE_ID: '2', CODE_NAME: '취소' },
      ],
    },
  },
});
