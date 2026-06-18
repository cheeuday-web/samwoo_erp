Ext.define('iPlusERP.view.QC.WQC300.WQC302_WIN01', {
  extend: 'Ext.window.Window',
  xtype: 'WQC302_WIN01',
  title: '이미지 등록',
  width: 400,
  height: 700,
  modal: true,
  resizable: false,
  scrollable: true,
  closeToolText: '닫기',
  controller: 'WQC302_WIN01_CT',
  viewModel: 'WQC302_WIN01_ST',
  layout: 'fit',
  items: [
    {
      xtype: 'grid',
      flex: 1,
      bind: {
        store: '{store_01}',
      },
      listeners: {
        itemcontextmenu: function () {},
      },
      tbar: [
        '->',
        {
          xtype: 'filefield',
          id: 'filefieldFrmEA101_01',
          name: 'uploadFile',
          labelSeparator: '',
          emptyText: '첨부파일을 선택해주세요.',
          buttonText: '이미지선택',
          buttonOnly: true,
          ui: 'default-small',
        },
        {
          xtype: 'button',
          itemId: 'onBtnDelete',
          text: '삭제',
          ui: 'default-small',
        },
      ],
      columns: [
        {
          text: '사진',
          width: 150,
          style: 'text-align:center;',
          align: 'center',
          menuDisabled: true,
          sortable: false,
          dataIndex: 'DOCU_SEQ',
          renderer: 'onrendererPictuerColumn',
        },
        {
          text: '등록자',
          flex: 1,
          style: 'text-align:center;',
          align: 'center',
          menuDisabled: true,
          sortable: false,
          dataIndex: 'FINAL_OPMAN_NAME',
        },
        {
          text: '등록일시',
          flex: 1,
          style: 'text-align:center;',
          align: 'center',
          menuDisabled: true,
          sortable: false,
          dataIndex: 'FINAL_OPTIME',
          renderer: function (value) {
            if (value.replace(/\s/g, '') != '') {
              value =
                value.substring(0, 4) +
                '-' +
                value.substring(4, 6) +
                '-' +
                value.substring(6, 8);
            }
            return value;
          },
        },
        {
          xtype: 'checkcolumn',
          text: '삭<br>제',
          align: 'center',
          headerCheckbox: true,
          sortable: false,
          menuDisabled: true,
          width: 40,
          dataIndex: 'DELETE',
        },
      ],
    },
  ],
});
