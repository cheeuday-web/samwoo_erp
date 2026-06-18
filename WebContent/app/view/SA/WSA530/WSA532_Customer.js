Ext.define('iPlusERP.view.SA.WSA530.WSA532_Customer', {
  extend: 'Ext.window.Window',
  xtype: 'WSA532_Customer',
  title: replaceLocale('거래처 추가'),

  controller: 'WSA532_Customer',
  viewModel: {
    type: 'WSA532_Customer',
  },

  width: '60%',
  height: '60%',

  layout: {
    type: 'hbox',
    align: 'stretch',
  },
  bodyPadding: 5,

  items: [
    {
      xtype: 'grid',
      itemId: 'gridCustomer',
      flex: 2,
      bind: {
        store: '{gridStore_Customer}',
      },
      stateful: true,
      stateId:
        'AddCustomer_gridCustomer_V1' +
        window.sessionStorage.getItem('loginFlagUser'),
      tbar: [
        {
          xtype: 'fieldset',
          flex: 1,
          title: replaceLocale('상세검색'),
          collapsible: true,
          layout: {
            type: 'hbox',
            align: 'stretch',
          },
          defaults: {
            flex: 1,
            fieldDefaults: {
              labelSeparator: '',
            },
          },
          items: [
            {
              xtype: 'fieldcontainer',
              layout: {
                type: 'vbox',
                align: 'stretch',
              },
              items: [
                {
                  xtype: 'textfield',
                  itemId: 'tf_Search',
                  fieldLabel: replaceLocale('통합검색'),
                  emptyText: '거래처코드, 거래처명 검색',
                  inputType: 'search',
                  enableKeyEvents: true,
                  listeners: {
                    keyup: 'onKeyUp_Search',
                  },
                },
              ],
            },
          ],
        },
      ],
      columns: [
        {
          xtype: 'rownumberer',
        },
        {
          xtype: 'checkcolumn',
          dataIndex: 'SELECT',
          text: replaceLocale('선택'),
        },
        {
          text: replaceLocale('거래처코드'),
          align: 'center',
          dataIndex: 'CUSTOMER_CODE',
          renderer: function (value, meta, record) {
            meta.tdCls = 'fontImpotantCls';
            return value;
          },
        },
        {
          text: replaceLocale('거래처대분류'),
          align: 'center',
          dataIndex: 'BUSINESS_KIND1_NAME',
        },
        {
          text: replaceLocale('거래처명'),
          width: 250,
          dataIndex: 'CUSTOMER_NAME',
        },
        {
          text: replaceLocale('사업자등록번호'),
          width: 120,
          align: 'center',
          dataIndex: 'BUSINESS_NO',
          renderer: function (value) {
            value =
              value.substring(0, 3) +
              '-' +
              value.substring(3, 5) +
              '-' +
              value.substring(5, 10);
            return value;
          },
        },
        {
          text: replaceLocale('대표자명'),
          align: 'left',
          dataIndex: 'PRESIDENT_NAME',
        },
        {
          text: replaceLocale('업태'),
          dataIndex: 'BUSINESS_STATUS_1',
        },
        {
          text: replaceLocale('종목'),
          dataIndex: 'BUSINESS_ITEM_1',
        },
        {
          text: replaceLocale('우편번호'),
          align: 'center',
          dataIndex: 'POST_CODE',
        },
        {
          text: replaceLocale('주소상세1'),
          width: 250,
          dataIndex: 'ADDRESS',
        },
        {
          text: replaceLocale('주소상세2'),
          width: 200,
          dataIndex: 'ADDR2',
        },
        {
          text: replaceLocale('전화번호'),
          width: 120,
          dataIndex: 'TELEPHONE_NO',
        },
        {
          text: replaceLocale('팩스번호'),
          width: 120,
          dataIndex: 'FACSIMILE_NO',
        },
      ],
    },

    {
      width: 50,
      itemId: 'multiBtn',
      layout: { type: 'vbox', align: 'center', pack: 'center' },
      style: 'border-left:1px solid #eee;border-right:1px solid #eee;',
      items: [
        {
          xtype: 'button',
          itemId: 'btn_Right',
          iconCls: 'x-fa fa-angle-right',
          ui: 'btnCls_other2',
        },
        {
          xtype: 'button',
          itemId: 'btn_DoubleRight',
          margin: '5 0 20 0',
          iconCls: 'x-fa fa-angle-double-right',
          ui: 'btnCls_other2',
        },
        {
          xtype: 'button',
          itemId: 'btn_Left',
          margin: '5 0 0 0',
          iconCls: 'x-fa fa-angle-left',
          ui: 'btnCls_other2',
        },
        {
          xtype: 'button',
          itemId: 'btn_DoubleLeft',
          margin: '5 0 0 0',
          iconCls: 'x-fa fa-angle-double-left',
          ui: 'btnCls_other2',
        },
      ],
    },
    {
      xtype: 'grid',
      itemId: 'gridSelect',
      flex: 2,
      bind: {
        store: '{gridStoreSelect}',
      },
      columns: [
        {
          xtype: 'rownumberer',
        },
        {
          xtype: 'checkcolumn',
          text: replaceLocale('삭제'),
          dataIndex: 'DELETE',
        },
        {
          text: replaceLocale('거래처코드'),
          align: 'center',
          dataIndex: 'CUSTOMER_CODE',
          renderer: function (value, meta, record) {
            meta.tdCls = 'fontImpotantCls';
            return value;
          },
        },
        {
          text: replaceLocale('거래처명'),
          width: 250,
          dataIndex: 'CUSTOMER_NAME',
        },
        {
          text: replaceLocale('사업자등록번호'),
          width: 120,
          align: 'center',
          dataIndex: 'BUSINESS_NO',
          renderer: function (value) {
            value =
              value.substring(0, 3) +
              '-' +
              value.substring(3, 5) +
              '-' +
              value.substring(5, 10);
            return value;
          },
        },
        {
          text: replaceLocale('대표자명'),
          align: 'left',
          dataIndex: 'PRESIDENT_NAME',
        },
        {
          text: replaceLocale('업태'),
          dataIndex: 'BUSINESS_STATUS_1',
        },
        {
          text: replaceLocale('종목'),
          dataIndex: 'BUSINESS_ITEM_1',
        },
        {
          text: replaceLocale('우편번호'),
          align: 'center',
          dataIndex: 'POST_CODE',
        },
        {
          text: replaceLocale('주소상세1'),
          width: 250,
          dataIndex: 'ADDRESS',
        },
        {
          text: replaceLocale('주소상세2'),
          width: 200,
          dataIndex: 'ADDR2',
        },
        {
          text: replaceLocale('전화번호'),
          width: 120,
          dataIndex: 'TELEPHONE_NO',
        },
        {
          text: replaceLocale('팩스번호'),
          width: 120,
          dataIndex: 'FACSIMILE_NO',
        },
      ],
    },
  ],
  bbar: {
    ui: 'footer',
    items: [
      '->',
      {
        xtype: 'button',
        itemId: 'btn_Apply',
        text: '적용',
        ui: 'default-small',
      },
      {
        xtype: 'button',
        text: replaceLocale('닫기'),
        ui: 'btnCls_other5',
        listeners: {
          click: function (btn) {
            btn.up('window').close();
          },
        },
      },
    ],
  },
});
