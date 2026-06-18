/***************************************************************************
 * 프로그램명 : 기준정보 > 전자결재관리 > 결재업무 설정
 * 파  일  명 : FrmST103
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.08.09
 * 테  이  블 : TEA107,TEA107D,TIN114,TIN122
 * 참조 테이블: TCO101
 *
 * 설      명 : 결재업무 설정 view
 ***************************************************************************/
Ext.define('iPlusERP.view.CO.WCO300.FrmST103', {
  extend: 'Ext.panel.Panel',
  xtype: 'FrmST103',

  controller: 'FrmST103',
  viewModel: {
    type: 'FrmST103',
  },

  layout: {
    type: 'hbox',
    align: 'stretch',
  },

  dockedItems: [
    {
      xtype: 'commonToolbar2',
    },
  ],

  items: [
    {
      xtype: 'grid',
      title: replaceLocale('결재업무'),
      itemId: 'gridFrmST103_01',
      width: 300,
      bind: {
        store: '{storeFrmST103_01}',
      },
      columns: [
        {
          xtype: 'rownumberer',
        },
        {
          text: replaceLocale('코드'),
          width: 50,
          align: 'center',
          dataIndex: 'EABUS_NO',
          renderer: function (value, meta, record) {
            meta.tdCls = 'fontImpotantCls';
            return value;
          },
        },
        {
          text: replaceLocale('결재업무명'),
          flex: 1,
          align: 'left',
          dataIndex: 'EABUS_NAME',
        },
      ],
      listeners: {
        select: 'onSelect',
      },
    },
    {
      xtype: 'tbspacer',
      width: 10,
    },
    {
      xtype: 'grid',
      itemId: 'gridFrmST103_02',
      title: replaceLocale('담당자 설정'),
      flex: 1,
      bind: {
        store: '{storeFrmST103_02}',
      },
      columnLines: true,
      plugins: [
        {
          ptype: 'cellediting',
          clicksToEdit: 1,
        },
        {
          ptype: 'gridexporter',
        },
      ],
      tbar: [
        {
          xtype: 'displayfield',
          value:
            '<i class="fas fa-info-circle"></i> ' +
            replaceLocale('최종결재권한이란?') +
            '<br/>' +
            replaceLocale(
              '결재권한을 부여받은 담당자는 최종결재를 진행할 수 있습니다.'
            ) +
            '<br/>' +
            replaceLocale(
              '금액제한은 결재권한을 부여받은 담당자가 결재할 수 있는 금액입니다.'
            ) +
            '<br/>' +
            replaceLocale(
              '최종결재 권한이 부여되는 만큼 신중히 확인 후 저장 부탁드립니다.'
            ),
          fieldStyle: 'color:red',
          margin: '0 0 4 0',
        },
      ],
      tools: [
        {
          xtype: 'button',
          text: replaceLocale('담당자 추가'),
          margin: '0 5 0 0',
          ui: 'btnCls_other2',
          handler: 'onAddManager',
        },
        {
          xtype: 'button',
          text: replaceLocale('삭제'),
          ui: 'btnCls_other2',
          handler: 'onDeleteManager',
        },
      ],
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
          text: '<font color="#FF006C">*</font>' + replaceLocale('구분'),
          align: 'center',
          flex: 1,
          dataIndex: 'MULDEC_FLAG',
          editor: null,
          renderer: 'onRenderer_MULDEC_FLAG',
        },
        {
          text: replaceLocale('최종결재권한'),
          columns: [
            {
              xtype: 'checkcolumn',
              text: replaceLocale('권한'),
              dataIndex: 'DECIDE_FLAG',
              listeners: {
                beforecheckchange: function (
                  column,
                  rowIndex,
                  checked,
                  record
                ) {
                  if (record.get('EABUS_NO') == '031') {
                    return false;
                  }
                },
              },
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('금액제한'),
              dataIndex: 'DECIDE_AMT',
              format: '0,000',
              cls: 'editColumnCls',
              editor: {
                xtype: 'numberfield',
                decimalPrecision: 0,
                allowBlank: false,
              },
            },
          ],
        },
        {
          text: replaceLocale('부서명'),
          align: 'center',
          flex: 1,
          dataIndex: 'DEPARTMENT_NAME',
        },
        {
          text: replaceLocale('직위'),
          align: 'center',
          flex: 1,
          dataIndex: 'LEVEL_NAME',
          renderer: function (value) {
            if (value.trim() == '') {
              value = '';
            }
            return value;
          },
        },
        {
          text: replaceLocale('사원번호'),
          align: 'center',
          flex: 1,
          dataIndex: 'EMPLOYEE_NO',
        },
        {
          text: replaceLocale('성명'),
          align: 'center',
          flex: 1,
          dataIndex: 'BASE_NAME',
        },
        {
          text: replaceLocale('최종등록자'),
          align: 'center',
          flex: 1,
          dataIndex: 'LAST_CREATE_NAME',
        },
        {
          xtype: 'datecolumn',
          text: replaceLocale('최종등록일시'),
          flex: 1,
          format: 'Y/m/d H:i',
          dataIndex: 'LAST_CREATE_TIME',
        },
      ],
    },
  ],
});
