Ext.define('iPlusERP.view.PR.WPR200.WPR207Controller', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WPR207',

  rRecord: false,
  rRowKey: false,

  rOutRecord: false,

  init: function () {
    this.control({
      WPR207: {},
      'WPR207 #gridOutOrder': {
        cellclick: 'onCellClick',
      },
      'WPR207 button': {
        click: this.onBtn_Click,
      },
      'WPR207 textfield': {
        keyup: this.onKeyUp,
      },
      menu: {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
      },
      'menu datefield': {
        focusenter: this.onFocusEnter,
      },
      'menu textfield': {
        focusenter: this.onFocusEnter,
      },
    });
  },

  onView: function () {
    var me = this;

    const grid = me.getView().down('#gridOutOrder');
    const store = me.getViewModel().getStore('gridStoreOutOrder');

    store.removeAll();

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        FROM_DATE: Ext.util.Format.date(
          me.getView().down('#df_Search01_FromDate').getValue(),
          'Ymd',
        ),
        TO_DATE: Ext.util.Format.date(
          me.getView().down('#df_Search01_ToDate').getValue(),
          'Ymd',
        ),
        SEARCH_NAME: me.getView().down('#txtSearch1').getValue(),
        SEARCH_NAME_MATERIAL: me.getView().down('#txtSearch5').getValue(),
        OUTORDER_NO: me.getView().down('#txtSearch2').getValue(),
        INPUT_NO: me.getView().down('#txtSearch3').getValue(),
        ORDER_NO: me.getView().down('#txtSearch4').getValue(),
        PLANT_CODE: me.getView().down('#cboPlant').getValue()
          ? me.getView().down('#cboPlant').getValue()
          : '',
        MAT_FLAG: me.getView().down('#cbo_MaterialFlag').getValue()
          ? me.getView().down('#cbo_MaterialFlag').getValue().toString()
          : '',
        USR_ID: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }
        }
      },
    });
  },

  onBtn_Move_WSA311: function (btn) {
    var me = this;

    if (!me.rSelectRecord) {
      Ext.Msg.alert('알림', '외주발주내역을 선택하세요.');
      return;
    }

    var tabPanel = Ext.getCmp('ContentPanel');

    onCreateTap('WPR205', replaceLocale('외주발주등록'));
    tabPanel
      .getActiveTab()
      .getController()
      .onView2(me.rSelectRecord.get('M_ORDER_NO'));
  },

  onBtn_Click: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_Apply': {
        me.onBtn_Menu_Click(btn); // 도착일 적용
        break;
      }
      case 'btn_Search': {
        me.onView_SearchField(btn); // 검색어로 조회
        break;
      }
      case 'btn_SearchReset': {
        me.onReset_SearchField(btn); // 검색어 초기화
        break;
      }
      case 'btn_OptionApply': {
        me.onView_OptionField(btn); // 선택사항 적용
        break;
      }
      case 'btn_OptionReset': {
        me.onReset_OptionField(btn); // 선택사항 초기화
        break;
      }
    }
  },

  onKeyUp: function (field, event, options) {
    var me = this;

    switch (field.itemId) {
      case 'txtSearch1':
      case 'txtSearch2':
      case 'txtSearch3':
      case 'txtSearch4':
      case 'txtSearch5': {
        if (event.getKey() == event.ENTER) {
          var btn = me.getView().down('#btn_Search');
          this.onView_SearchField(btn);
        }
      }
    }
  },

  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up('button');

    if (btn.itemId == 'btn_SearchDate01') {
      me.onSet_BtnText(btn, '가입고일', menu);
    }
  },

  onSet_BtnText: function (btn, defaultText, menu) {
    var me = this;

    var settingDate = getServerDateSync(),
      fromDate = getServerDateSync(),
      toDate = getServerDateSync(),
      gubun = menu.gubun;

    if (gubun == '00') {
      settingText = defaultText;
      fromDate.setMonth(fromDate.getMonth() - 1);

      me.getView()
        .down('#' + btn.dfLink + '_FromDate')
        .setValue(fromDate);
      me.getView()
        .down('#' + btn.dfLink + '_ToDate')
        .setValue(toDate);
    } else {
      if (gubun == '01') {
        fromDate.setDate(fromDate.getDate() - 1);
      } else if (gubun == '02') {
        fromDate.setDate(fromDate.getDate() - 7);
      } else if (gubun == '03') {
        fromDate.setMonth(fromDate.getMonth() - 1);
      } else if (gubun == '04') {
        fromDate.setFullYear(fromDate.getFullYear() - 1);
      } else if (gubun == '05') {
        fromDate = me
          .getView()
          .down('#' + btn.dfLink + '_FromDate')
          .getValue();
        toDate = me
          .getView()
          .down('#' + btn.dfLink + '_ToDate')
          .getValue();
        menu.ownerCt.hide();
      }

      me.getView()
        .down('#' + btn.dfLink + '_FromDate')
        .setValue(fromDate);
      me.getView()
        .down('#' + btn.dfLink + '_ToDate')
        .setValue(toDate);

      fromDate = me
        .getView()
        .down('#' + btn.dfLink + '_FromDate')
        .getValue();
      toDate = me
        .getView()
        .down('#' + btn.dfLink + '_ToDate')
        .getValue();

      settingText =
        defaultText +
        ' ' +
        Ext.util.Format.date(fromDate, 'Y/m/d') +
        '~' +
        Ext.util.Format.date(toDate, 'Y/m/d');
    }

    btn.setText(settingText);

    me.onView();
  },

  onView_SearchField: function (btn) {
    var me = this;

    const menu = btn.up('toolbar').ownerCt;
    let isThere = false;
    Ext.each(menu.items.items, function (field) {
      if (
        field.xtype == 'textfield' ||
        field.xtype == 'combo' ||
        field.xtype == 'tagfield'
      ) {
        if (field.getValue() && field.getValue().length > 0) {
          isThere = true;
        }
      }
    });

    btn
      .up('button')
      .setText(
        isThere ? replaceLocale('검색어 설정됨') : replaceLocale('검색어'),
      );

    menu.hide();
    me.onView();
  },

  onReset_SearchField: function (btn) {
    var me = this;

    const menu = btn.up('toolbar').ownerCt;
    Ext.each(menu.items.items, function (field) {
      if (
        field.xtype == 'textfield' ||
        field.xtype == 'combo' ||
        field.xtype == 'tagfield'
      ) {
        field.setValue(field.originalValue);
      }
    });

    btn.up('button').setText(replaceLocale('검색어'));
  },

  onView_OptionField: function (btn) {
    var me = this;

    const menu = btn.up('toolbar').ownerCt;
    let isThere = false;
    Ext.each(menu.items.items, function (field) {
      if (
        field.xtype == 'textfield' ||
        field.xtype == 'combo' ||
        field.xtype == 'tagfield'
      ) {
        if (field.getValue() && field.getValue().length > 0) {
          isThere = true;
        }
      }
    });

    btn
      .up('button')
      .setText(
        isThere ? replaceLocale('선택사항 설정됨') : replaceLocale('선택사항'),
      );

    menu.hide();
    me.onView();
  },

  onReset_OptionField: function (btn) {
    var me = this;

    const menu = btn.up('toolbar').ownerCt;
    Ext.each(menu.items.items, function (field) {
      if (
        field.xtype == 'textfield' ||
        field.xtype == 'combo' ||
        field.xtype == 'tagfield'
      ) {
        field.setValue(field.originalValue);
      }
    });

    btn.up('button').setText(replaceLocale('선택사항'));
  },

  onMenu_Show: function (menu, item) {
    var me = this;

    var btn = menu.up('button');
    if (btn && !btn.ytype) {
      return;
    }

    me.rClickField = false;
  },

  onMenu_Click: function (menu, item) {
    var me = this;

    var btn = menu.up('button');
    if (btn && !btn.ytype) {
      return;
    }

    if (item && (item.xtype == 'textfield' || item.xtype == 'datefield')) {
      me.rClickField = item;
      me.rClickField.focus(true);
    }
  },

  onFocusEnter: function (field) {
    var me = this;

    var btn = field.up('button');
    if (btn && !btn.ytype) {
      return;
    }

    if (me.rClickField) {
      me.rClickField.focus();
      return;
    }
  },

  onCellClick: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
    var me = this;

    const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex;
    if (dataIndex == 'INPUT_NO') {
      var tabPanel = Ext.getCmp('ContentPanel');
      onCreateTapMove(
        'WPR206',
        replaceLocale('외주가입고등록'),
        'C0286',
        'C0293',
      );
      tabPanel.getActiveTab().getController().onViewOne(record);
    }
  },

  onPrint: function () {
    var me = this;

    const store = me.getViewModel().getStore('gridStoreOutOrder');

    if (!store || store.getCount() === 0) {
      Ext.Msg.alert(replaceLocale('알림'), '출력할 데이터가 없습니다.');
      return;
    }

    // 데이터 가져오기
    const records = store.getData().items;
    const fromDate = me.getView().down('#df_Search01_FromDate').getValue();
    const toDate = me.getView().down('#df_Search01_ToDate').getValue();

    // 출력창 생성
    const printWindow = window.open('', '_blank', 'width=900,height=700');

    // HTML 생성
    let html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>외주가입고 현황</title>
  <style>
    @media screen {
      .page {
        border: 2px dashed #999;
        padding: 10px;
        margin-bottom: 20px;
        box-shadow: 0 2px 5px rgba(0,0,0,0.1);
      }
      
      .page-separator {
        border-top: 3px dashed #666;
        margin: 20px 0;
        text-align: center;
        position: relative;
      }
      
      .page-separator span {
        background: white;
        padding: 5px 15px;
        position: relative;
        top: -12px;
        color: #666;
        font-size: 10pt;
      }
    }
    
    @media print {
      @page {
        size: A4 portrait;
        margin: 8mm 8mm 8mm 8mm;
      }
      
      .page-break {
        page-break-after: always;
        page-break-inside: avoid;
      }
      
      .no-print {
        display: none;
      }
      
      .page-separator {
        display: none;
      }
      
      .signature-section {
        page-break-inside: avoid;
      }
      
      tbody tr {
        page-break-inside: avoid;
      }
    }
    
    body {
      font-family: 'Malgun Gothic', 'Apple SD Gothic Neo', sans-serif;
      font-size: 9pt;
      line-height: 1.2;
      margin: 10px;
      background-color: #f5f5f5;
    }
    
    @media print {
      body {
        margin: 0;
        padding: 0;
        line-height: 1.2;
      }
    }
    
    .header {
      text-align: center;
      margin-bottom: 10px;
    }
    
    .header h1 {
      font-size: 18pt;
      margin: 5px 0;
    }
    
    .info-section {
      margin-bottom: 8px;
      font-size: 9pt;
    }
    
    .signature-section {
      width: 100%;
      margin-top: 20px;
      margin-bottom: 30px;
      border-collapse: collapse;
    }
    
    .signature-section td {
      border: 1px solid #000;
      padding: 8px;
      text-align: center;
      height: 60px;
    }
    
    .signature-section .label {
      background-color: #f0f0f0;
      font-weight: bold;
      width: 80px;
    }
    
    .data-table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 5px;
      font-size: 8pt;
    }
    
    .data-table th,
    .data-table td {
      border: 1px solid #000;
      padding: 3px 2px;
      text-align: center;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 150px;
      line-height: 1.2;
      height: auto;
    }
    
    .data-table th {
      background-color: #e0e0e0;
      font-weight: bold;
      padding: 4px 2px;
      line-height: 1.2;
      height: auto;
    }
    
    .data-table .text-left {
      text-align: left;
    }
    
    .data-table .text-right {
      text-align: right;
    }
    
    .data-table .text-center {
      text-align: center;
    }
    
    .summary-row {
      background-color: #f5f5f5;
      font-weight: bold;
    }
    
    .print-button {
      position: fixed;
      top: 10px;
      right: 10px;
      padding: 10px 20px;
      font-size: 12pt;
      cursor: pointer;
      z-index: 1000;
      background-color: #5fa2dd;
      color: white;
      border: none;
      border-radius: 4px;
      font-weight: bold;
      box-shadow: 0 2px 4px rgba(0,0,0,0.2);
    }
    
    .print-button:hover {
      background-color: #4a8bc2;
    }
    
    .footer {
      text-align: center;
      margin-top: 10px;
      font-size: 9pt;
    }
  </style>
</head>
<body>
  <button class="print-button no-print" onclick="window.print()">인쇄</button>
`;

    // 페이지당 행 수 설정 (첫 페이지는 사인란이 있어서 적게)
    const rowsPerFirstPage = 41;
    const rowsPerPage = 48;

    // 전체 페이지 수 계산
    const totalPages =
      Math.ceil((records.length - rowsPerFirstPage) / rowsPerPage) +
      (records.length > 0 ? 1 : 0);

    let currentRow = 0;
    let pageNumber = 1;

    // 합계 계산
    let totalQty = 0,
      totalInspectQty = 0,
      totalGdQty = 0,
      totalNgdQty = 0,
      totalAmount = 0;
    records.forEach(function (record) {
      totalQty += record.get('INPUT_QTY') || 0;
      totalInspectQty += record.get('INSPECT_QTY') || 0;
      totalGdQty += record.get('GD_QTY') || 0;
      totalNgdQty += record.get('NGD_QTY') || 0;
      totalAmount += record.get('INPUT_AMOUNT') || 0;
    });

    while (currentRow < records.length) {
      const isFirstPage = pageNumber === 1;
      const rowsThisPage = isFirstPage ? rowsPerFirstPage : rowsPerPage;

      // 페이지 헤더
      html += `
  <div class="page${pageNumber > 1 ? ' page-break' : ''}">
`;

      // 첫 페이지에만 사인란 추가
      if (isFirstPage) {
        html += `
    <div class="header">
      <table style="width: 100%; border-collapse: collapse;">
        <tr>
          <td style="width: 25%; vertical-align: top;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td colspan="3" style="border: 1px solid #000; padding: 5px; text-align: center; font-weight: bold; background-color: #f0f0f0;">
                  부서
                </td>
              </tr>
              <tr>
                <td style="border: 1px solid #000; padding: 5px; text-align: center; width: 33%; font-size: 9pt;">작 성</td>
                <td style="border: 1px solid #000; padding: 5px; text-align: center; width: 33%; font-size: 9pt;">검 토</td>
                <td style="border: 1px solid #000; padding: 5px; text-align: center; width: 34%; font-size: 9pt;">승 인</td>
              </tr>
              <tr>
                <td style="border: 1px solid #000; padding: 5px; height: 60px;"></td>
                <td style="border: 1px solid #000; padding: 5px; height: 60px;"></td>
                <td style="border: 1px solid #000; padding: 5px; height: 60px;"></td>
              </tr>
            </table>
          </td>
          <td style="width: 50%; text-align: center; vertical-align: middle;">
            <h1 style="margin: 0;">외주가입고 현황</h1>
          </td>
          <td style="width: 25%; vertical-align: top;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td colspan="3" style="border: 1px solid #000; padding: 5px; text-align: center; font-weight: bold; background-color: #f0f0f0;">
                  회계
                </td>
              </tr>
              <tr>
                <td style="border: 1px solid #000; padding: 5px; text-align: center; width: 33%; font-size: 9pt;">작 성</td>
                <td style="border: 1px solid #000; padding: 5px; text-align: center; width: 33%; font-size: 9pt;">검 토</td>
                <td style="border: 1px solid #000; padding: 5px; text-align: center; width: 34%; font-size: 9pt;">승 인</td>
              </tr>
              <tr>
                <td style="border: 1px solid #000; padding: 5px; height: 60px;"></td>
                <td style="border: 1px solid #000; padding: 5px; height: 60px;"></td>
                <td style="border: 1px solid #000; padding: 5px; height: 60px;"></td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </div>
`;
      }

      html += `
    <div class="info-section">
      외주처명 : <br>
      가입고일 : ${Ext.util.Format.date(fromDate, 'Y-m-d')} ~ ${Ext.util.Format.date(toDate, 'Y-m-d')}
      <span style="float: right;">출력일 : ${Ext.util.Format.date(new Date(), 'Y-m-d')}</span>
    </div>
`;

      // 데이터 테이블
      html += `
    <table class="data-table">
      <thead>
        <tr>
          <th>No</th>
          <th>외주처</th>
          <th>가입고일</th>
          <th>품목코드</th>
          <th>외주품명</th>
          <th>규격</th>
          <th>수량</th>
          <th>단가</th>
          <th>금액</th>
          <th>비고</th>
        </tr>
      </thead>
      <tbody>
`;

      // 현재 페이지 데이터
      const endRow = Math.min(currentRow + rowsThisPage, records.length);
      for (let i = currentRow; i < endRow; i++) {
        const record = records[i];
        html += `
        <tr>
          <td>${i + 1}</td>
          <td class="text-left">${record.get('CUSTOMER_NAME') || ''}</td>
          <td>${Ext.util.Format.date(record.get('INPUT_DATE'), 'Y-m-d') || ''}</td>
          <td>${record.get('MATERIAL_CODE') || ''}</td>
          <td class="text-left">${record.get('MATERIAL_NAME') || ''}</td>
          <td class="text-left">${record.get('MATERIAL_SPEC') || ''}</td>
          <td class="text-right">${Ext.util.Format.number(record.get('INPUT_QTY') || 0, '0,000.##')}</td>
          <td class="text-right">${Ext.util.Format.number(record.get('INPUT_UPRICE') || 0, '0,000.##')}</td>
          <td class="text-right">${Ext.util.Format.number(record.get('INPUT_AMOUNT') || 0, '0,000.##')}</td>
          <td class="text-left">${record.get('BIGO') || ''}</td>
        </tr>
`;
      }

      // 마지막 페이지에 합계 추가
      if (endRow === records.length) {
        html += `
        <tr class="summary-row">
          <td colspan="6">합 계</td>
          <td class="text-right">${Ext.util.Format.number(totalQty, '0,000.##')}</td>
          <td></td>
          <td class="text-right">${Ext.util.Format.number(totalAmount, '0,000.##')}</td>
          <td></td>
        </tr>
`;
      }

      html += `
      </tbody>
    </table>
    
    <div class="footer">
      ${pageNumber}/${totalPages}
    </div>
  </div>
`;

      currentRow = endRow;
      pageNumber++;
    }

    html += `
</body>
</html>
`;

    // 출력창에 HTML 쓰기
    printWindow.document.write(html);
    printWindow.document.close();

    // 자동 인쇄 (선택사항)
    // printWindow.onload = function() {
    //   printWindow.print();
    // };
  },
});
