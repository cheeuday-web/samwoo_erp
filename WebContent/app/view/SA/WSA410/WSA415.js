/***************************************************************************
 * 프로그램명 : 영업관리 > 출고관리 > PackingList등록
 * 파  일  명 : WSA415
 * 작  성  자 : 김유진
 * 작  성  일 : 
 * 테  이  블 : 
 * 참조 테이블: 
 * //
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : PackingList등록 view
 ***************************************************************************/
Ext.define("iPlusERP.view.SA.WSA410.WSA415", {
  extend: "Ext.panel.Panel",
  xtype: "WSA415",

  controller: "WSA415",
  viewModel: "WSA415",

  layout: {
    type: "vbox",
    align: "stretch",
  },

  dockedItems: [
    {
      xtype: "commonToolbar2",
    },
  ],

  tbar: [
    {
      xtype: "fieldset",
      flex: 1,
      title: replaceLocale("상세검색"),
      collapsible: true,
      layout: {
        type: "hbox",
        align: "stretch",
      },
      defaults: {
        anchor: "100%",
        flex: 1,
        fieldDefaults: {
          labelSeparator: "",
        },
      },
      items: [
        {
          xtype: "fieldcontainer",
          layout: {
            type: "vbox",
            align: "stretch",
          },
          items: [
            {
              xtype: "fieldcontainer",
              layout: "hbox",
              defaults: {
                margin: "0 5 0 0",
              },
              items: [
                {
                  xtype: "button",
                  itemId: "btn_SearchDate01",
                  dfLink: "df_Search01",
                  text: replaceLocale("출고요청일"),
                  cls: "bold-button-text", // 추가
                  iconAlign: "right",
                  // iconCls: 'x-fa fa-caret-down',
                  ui: "btnCls_other3",
                  ytype: true,
                  menu: {
                    plain: true,
                    items: [
                      {
                        text: "기본",
                        gubun: "00",
                        handler: "onBtn_Menu_Click",
                      },
                      { text: "1일", gubun: "01", handler: "onBtn_Menu_Click" },
                      { text: "1주", gubun: "02", handler: "onBtn_Menu_Click" },
                      {
                        text: "1개월",
                        gubun: "03",
                        handler: "onBtn_Menu_Click",
                      },
                      { text: "1년", gubun: "04", handler: "onBtn_Menu_Click" },
                      { xtype: "menuseparator" },
                      { text: "직접입력" },
                      {
                        xtype: "datefield",
                        itemId: "df_Search01_ToDate",
                        emptyText: "From",
                        width: 130,
                        value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                        padding: "5 0",
                      },
                      {
                        xtype: "datefield",
                        itemId: "df_Search01_FromDate",
                        emptyText: "To",
                        width: 130,
                        value: new Date(),
                      },
                      {
                        xtype: "button",
                        itemId: "btn_Apply",
                        margin: 5,
                        gubun: "05",
                        ui: "btnCls_other2",
                        text: "적용하기",
                      },
                    ],
                  },
                },
                {
                  xtype: "button",
                  itemId: "btn_SearchDate02",
                  dfLink: "df_Search02",
                  text: replaceLocale("납기일"),
                  cls: "bold-button-text", // 추가
                  iconAlign: "right",
                  // iconCls: 'x-fa fa-caret-down',
                  ui: "btnCls_other3",
                  ytype: true,
                  menu: {
                    plain: true,
                    items: [
                      {
                        text: "기본",
                        gubun: "00",
                        handler: "onBtn_Menu_Click",
                      },
                      { text: "1일", gubun: "01", handler: "onBtn_Menu_Click" },
                      { text: "1주", gubun: "02", handler: "onBtn_Menu_Click" },
                      {
                        text: "1개월",
                        gubun: "03",
                        handler: "onBtn_Menu_Click",
                      },
                      { text: "1년", gubun: "04", handler: "onBtn_Menu_Click" },
                      { xtype: "menuseparator" },
                      { text: "직접입력" },
                      {
                        xtype: "datefield",
                        itemId: "df_Search02_ToDate",
                        emptyText: "From",
                        width: 130,
                        //value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                        padding: "5 0",
                      },
                      {
                        xtype: "datefield",
                        itemId: "df_Search02_FromDate",
                        emptyText: "To",
                        width: 130,
                      },
                      {
                        xtype: "button",
                        itemId: "btn_Apply2",
                        margin: 5,
                        gubun: "05",
                        ui: "btnCls_other2",
                        text: "적용하기",
                      },
                    ],
                  },
                },
                {
                  xtype: "button",
                  text: replaceLocale("검색어"),
                  cls: "bold-button-text", // 추가
                  iconAlign: "right",
                  // iconCls: 'x-fa fa-caret-down',
                  ui: "btnCls_other3",
                  ytype: true,
                  menu: {
                    plain: true,
                    defaults: {
                      padding: "5 0 0 0",
                    },
                    items: [
                      {
                        xtype: "textfield",
                        itemId: "serchCustomer",
                        emptyText: "거래처",
                        autoEl: {
                          "data-qtip": "거래처",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "SearchMaterialCode",
                        emptyText: "품목코드",
                        autoEl: {
                          "data-qtip": "품목코드",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "serchMaterialName",
                        emptyText: "품목명",
                        autoEl: {
                          "data-qtip": "품목명",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "serchMaterialSpec",
                        emptyText: "규격",
                        autoEl: {
                          "data-qtip": "규격",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "serchSaleDeptName",
                        emptyText: "실적부서",
                        autoEl: {
                          "data-qtip": "실적부서",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "SearchConsignee",
                        emptyText: "해외 Consignee",
                        autoEl: {
                          "data-qtip": "해외 Consignee",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "serchCustOrderNo",
                        emptyText: "고객발주번호",
                        autoEl: {
                          "data-qtip": "고객발주번호",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "serchOrderNo",
                        emptyText: "수주번호",
                        autoEl: {
                          "data-qtip": "수주번호",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "serchShipOrderNo",
                        emptyText: "출고의뢰번호",
                        autoEl: {
                          "data-qtip": "출고의뢰번호",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "toolbar",
                        padding: "5 0",
                        items: [
                          {
                            xtype: "button",
                            itemId: "btn_Search",
                            ui: "btnCls_other2",
                            text: "검색",
                          },
                          "->",
                          {
                            xtype: "button",
                            itemId: "btn_SearchReset",
                            ui: "btnCls_other3",
                            text: "초기화",
                          },
                        ],
                      },
                    ],
                  },
                },
                {
                  xtype: "button",
                  text: "선택사항",
                  cls: "bold-button-text", // 추가
                  iconAlign: "right",
                  // iconCls: 'x-fa fa-caret-down',
                  ui: "btnCls_other3",
                  ytype: true,
                  menu: {
                    plain: true,
                    defaults: {
                      padding: "5 0 0 0",
                    },
                    items: [
                      {
                        xtype: "tagfield",
                        itemId: "cboPlant",
                        emptyText: replaceLocale("사업장"),
                        autoEl: {
                          "data-qtip": "사업장",
                        },
                        queryMode: "local",
                        displayField: "CODE_NAME",
                        valueField: "CODE_ID",
                        bind: {
                          store: "{cboStorePlantCode}",
                        },
                        publishes: "value",
                        forceSelection: true,
                        editable: true,
                      },
                      {
                        xtype: "tagfield",
                        itemId: "cboOrderGbn2",
                        emptyText: "수주구분",
                        autoEl: {
                          "data-qtip": replaceLocale("수주구분"),
                        },
                        queryMode: "local",
                        displayField: "CODE_NAME",
                        valueField: "CODE_ID",
                        bind: {
                          store: "{cboStoreOrderGbn}",
                        },
                        // value: '3',
                        publishes: "value",
                        forceSelection: true,
                        editable: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "tfSaleManCode",
                        name: "SALE_MAN_CODE",
                        emptyText: "영업담당자",
                        hidden: true,
                      },
                      {
                        xtype: "combobox",
                        itemId: "cboStatusGbn",
                        emptyText: "수주상태",
                        autoEl: {
                          "data-qtip": "수주상태",
                        },
                        queryMode: "local",
                        displayField: "CODE_NAME",
                        valueField: "CODE_ID",
                        bind: {
                          store: "{cboStoreOrderStatus}",
                        },
                        forceSelection: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "tfSaleManName2",
                        name: "SALE_MAN_NAME",
                        emptyText: "영업담당자",
                        autoEl: {
                          "data-qtip": "영업담당자",
                        },
                        triggers: {
                          search: {
                            cls: "x-form-search-trigger",
                            handler: "onOpenWindow",
                          },
                        },
                        editable: false,
                      },
                      {
                        xtype: "checkboxfield",
                        itemId: "tf_Packing",
                        // name: 'SALE_MAN_N4ME',
                        boxLabel: replaceLocale("패킹건 숨기기"),
                      },
                      {
                        xtype: "toolbar",
                        padding: "5 0",
                        items: [
                          {
                            xtype: "button",
                            itemId: "btn_OptionApply",
                            ui: "btnCls_other2",
                            text: "적용하기",
                          },
                          "->",
                          {
                            xtype: "button",
                            itemId: "btn_OptionReset",
                            ui: "btnCls_other3",
                            text: "초기화",
                          },
                        ],
                      },
                    ],
                  },
                },
                // {
                //     xtype: 'tbspacer',
                //     flex: 1,
                // },
                // {
                //     xtype: 'textfield',
                //     itemId: 'tf_Search',
                //     fieldLabel: '통합검색',
                //     emptyText: '출고의뢰번호, 수주번호, 영업담당자, 폼목코드, 품목명, 규격, 고객발주번호',
                //     flex: 2,
                //     inputType: 'search',
                //     checkChangeBuffer: 300,
                //     enableKeyEvents: true
                // }
              ],
            },
          ],
        },
      ],
    },
  ],

  items: [
    {
      xtype: "gridpanel",
      itemId: "gridShipOrderList",
      flex: 1,
      // minHeight: 200,
      bind: {
        store: "{storeShipOrderList}",
      },
      // split: true,
      region: "north",
      columnLines: true,

      stateful: true,
      stateId: "WSA415_gridShipOrderList_V3" + window.sessionStorage.getItem("loginFlagUser"),

      selModel: {
        type: "spreadsheet",
        columnSelect: true,
        extensible: false,
      },

      plugins: [
        {
          ptype: "gridexporter",
        },
        {
          ptype: "clipboard",
        },
      ],
      tbar: [
        {
          xtype: "textfield",
          itemId: "tf_Search",
          fieldLabel: replaceLocale("통합검색"),
          emptyText: replaceLocale("수주번호, 영업담당자, 거래처, 품목코드, 품목명, 규격"), //Part No, 제조사, S/No, C/S No
          flex: 2,
          inputType: "search",
          checkChangeBuffer: 300,
          enableKeyEvents: true,
        },
      ],

      columns: [
        // {
        //   xtype: 'rownumberer',
        // },
        {
          xtype: "checkcolumn",
          dataIndex: "SELECT",
          text: replaceLocale("선택"),
          headerCheckbox: true, // 헤더 체크박스
          width: 50,
          // tdCls: 'custom-checkbox', // 추가
          locked: true,
          renderer: function (value, meta, record, row, col) {
            var me = this;
            // 출고의뢰량과 Packing 수량이 같을 경우 선택 불가
            if (record.get("PRE_PACKING_QTY2") === "0") {
              meta["tdCls"] = "x-item-disabled";
            } else {
              meta["tdCls"] = "";
            }
            return new Ext.ux.CheckColumn().renderer(value);
          },
          listeners: {
            headercheckchange: "onheadercheckchange",
          },
        },
        {
          align: "center",
          dataIndex: "PRE_PACKING_STATUS",
          width: 70,
          text: "패킹상태",
          ignoreExport: true,
          locked: true,
          renderer: function (value, meta, record) {
            if (record.get("PRE_PACKING_QTY2") == "0") {
              // meta.tdStyle = 'background-color:blue;;color:#fff;';
              value = "완료";
            } else {
              meta.tdStyle = "background-color:red;;color:#fff;";
              value = "미완료";
            }
            return value;
          },
        },
        {
          text: replaceLocale("출고의뢰번호"),
          dataIndex: "SHIPPLAN_SEQ",
          align: "center",
          width: 110,
          locked: true,
          //locked: true,
          // renderer: function (value, meta, record) {
          //     meta.tdCls = 'fontImpotantCls';
          //     return value;
          // },
        },
        {
          dataIndex: "SHIP_ORDER_SEQNO",
          hidden: true,
        },
        {
          text: replaceLocale("수주번호"),
          dataIndex: "ORDER_NO",
          align: "center",
          width: 110,
          locked: true,
        },
        {
          text: replaceLocale("구분"),
          align: "center",
          width: 70,
          dataIndex: "ORDER_GBN_NAME",
        },
        {
          text: replaceLocale("상태"),
          align: "center",
          width: 50,
          dataIndex: "STATUS_GBN_NAME",
          renderer: function (value, meta, record) {
            if (value == "확정") {
              meta.tdStyle = "color:blue;font-weight:bold";
            } else {
              meta.tdStyle = "";
            }
            return value;
          },
        },
        {
          xtype: "datecolumn",
          text: replaceLocale("수주일"),
          dataIndex: "ORDER_DATE",
          editor: null,
        },
        {
          text: replaceLocale("거래처"),
          dataIndex: "CUSTOMER_NAME",
          width: 130,
        },
        {
          text: replaceLocale("Consignee"),
          dataIndex: "CONSIGNEE_NAME",
          width: 130,
        },
        {
          text: replaceLocale("품목코드"),
          dataIndex: "ITEM_CODE",
          align: "center",
          width: 70,
        },
        {
          text: replaceLocale("품목명"),
          dataIndex: "MATERIAL_NAME",
          width: 130,
          renderer: function (value, meta, record) {
            meta.tdStyle = "font-weight:bold;";
            return value;
          },
        },
        {
          text: replaceLocale("규격"),
          dataIndex: "MATERIAL_SPEC",
          width: 130,
        },
        {
          text: replaceLocale("Inter_Lock"),
          dataIndex: "INTER_LOCK_FLAG_NAME",
          align: "center",
          width: 100,
        },
        {
          xtype: "checkcolumn",
          text: replaceLocale("K/D"),
          dataIndex: "DIVIDED",
          width: 50,
          disabled: true,
        },
        {
          text: replaceLocale("K/D정보"),
          dataIndex: "CNT", // 설정, 미설정으로 변경하기
          align: "center",
          width: 70,
          renderer: function (value, meta, record) {
            if (value == 0) {
              value = "";
              // meta.tdStyle = 'border:1px solid red;color:red;';
            } else if (value > 0) {
              value = "설정됨";
              meta.tdStyle = "background-color:#d9d9d9;color:#000;font-weight:bold;";
            }
            return value;
          },
        },
        {
          xtype: "numbercolumn",
          text: replaceLocale("수주량"),
          dataIndex: "ORDER_QTY",
          width: 80,
          editor: null,
        },
        {
          xtype: "numbercolumn",
          text: replaceLocale("출고의뢰량"),
          dataIndex: "SHIP_ORDER_QTY",
          width: 90,
          editor: null,
        },

        {
          xtype: "numbercolumn",
          text: replaceLocale("Packing<br>수량"),
          dataIndex: "PACKING_QTY",
          width: 90,
          editor: null,
        },
        {
          xtype: "numbercolumn",
          text: replaceLocale("Packing<br>가능수량"),
          dataIndex: "PRE_PACKING_QTY2",
          width: 90,
          editor: null,
          renderer: function (value, meta, record) {
            meta.tdStyle = "color:blue";

            return Ext.util.Format.number(value, "0,000");
          },
        },
        // {
        //     xtype: 'numbercolumn',
        //     text: replaceLocale('Packing<br>가능수량'),
        //     dataIndex: 'BOX_ABLE_QTY',
        //     width: 90,
        //     editor: null,
        // },
        {
          xtype: "numbercolumn",
          text: replaceLocale("현재고량<br>(CNT)"),
          dataIndex: "NOW_QTY1",
          width: 90,
          editor: null,
          renderer: function (value, meta, record) {
            meta.tdStyle = "color:black;font-weight:bold;";

            return Ext.util.Format.number(value, "0,000");
          },
        },
        {
          xtype: "numbercolumn",
          text: replaceLocale("현재고량<br>(CA)"),
          dataIndex: "NOW_QTY2",
          width: 90,
          editor: null,
        },
        {
          xtype: "datecolumn",
          text: replaceLocale("납기일"),
          dataIndex: "DELIVERY_DATE",
          editor: null,
        },
        {
          xtype: "datecolumn",
          text: replaceLocale("출고요청일"),
          dataIndex: "SHIP_REQ_DATE",
          editor: null,
        },
        {
          xtype: "numbercolumn",
          text: replaceLocale("변경<br>차수"),
          dataIndex: "CHANGE_CNT",
          align: "center",
          width: 50,
          editor: null,
          renderer: function (value, meta, record, row, col) {
            return record.get("BOX_ABLE_QTY") == "0" ? "" : value;
          },
        },
        {
          text: replaceLocale("주문개요"),
          dataIndex: "BIGO",
          width: 100,
          editor: null,
        },
        {
          text: replaceLocale("포장방법"),
          dataIndex: "BOX_METHOD",
          width: 100,
          editor: null,
        },
        {
          text: replaceLocale("비고"),
          dataIndex: "REMARK",
          width: 80,
          editor: null,
        },
        {
          xtype: "numbercolumn",
          text: replaceLocale("단가"),
          dataIndex: "ORDER_PRICE",
          width: 80,
          editor: null,
        },
        {
          xtype: "numbercolumn",
          text: replaceLocale("공급가액"),
          dataIndex: "ORDER_AMOUNT",
          width: 90,
          editor: null,
        },
        {
          xtype: "numbercolumn",
          text: replaceLocale("세액"),
          dataIndex: "ORDER_TAX_AMOUNT",
          width: 80,
          editor: null,
        },
        {
          xtype: "checkcolumn",
          text: replaceLocale("부가세"),
          dataIndex: "TAXBILL_FLAG",
          width: 60,
          disabled: true,
        },
        {
          text: replaceLocale("창고명"),
          dataIndex: "WAREHOUSE_NAME",
          align: "center",
          width: 100,
        },
        {
          xtype: "checkcolumn",
          text: replaceLocale("생산<br>완료"),
          dataIndex: "PROD_END_FLAG",
          width: 60,
          disabled: true,
        },
        {
          xtype: "numbercolumn",
          text: replaceLocale("출하량"),
          dataIndex: "SHIPPED_QTY",
          width: 80,
          editor: null,
        },

        {
          text: replaceLocale("고객발주번호"),
          dataIndex: "CUST_ORDER_NO",
          width: 120,
        },
        {
          text: replaceLocale("실적부서"),
          dataIndex: "SALE_DEPT_NAME",
          align: "center",
          width: 90,
        },
        {
          text: replaceLocale("영업담당자"),
          dataIndex: "SALE_EMP_NAME",
          align: "center",
          width: 85,
        },
        {
          text: replaceLocale("사업장"),
          dataIndex: "PLANT_NAME",
          align: "center",
          width: 60,
        },
      ],
    },
    {
      xtype: "splitter",
      style: "background-color:#ccc;",
    },
    {
      xtype: "fieldcontainer",
      itemId: "bottomFieldContainer",
      layout: {
        type: "vbox",
        align: "stretch",
      },
      flex: 1,
      region: "center",
      minHeight: 300,
      items: [
        {
          xtype: "form",
          //itemId: 'form_Main',
          layout: "center",
          style: "border-bottom:1px solid #eee;",
          bodyPadding: "5 0",
          items: [
            {
              xtype: "button",
              itemId: "btn_MoveOutList",
              scale: "medium",
              margin: "0 100 0 0",
              iconCls: "fa-solid fa-angle-down",
            },
            {
              xtype: "button",
              itemId: "btn_MoveInList",
              scale: "medium",
              iconCls: "fa-solid fa-angle-up",
            },
          ],
        },
        {
          xtype: "tabpanel",
          itemId: "tabpanelMain",
          flex: 1,
          items: [
            {
              xtype: "gridpanel",
              title: replaceLocale("Packing List 등록"),
              itemId: "gridRegPackingList",
              flex: 1,
              bind: {
                store: "{storeRegPackingList}",
              },
              selModel: "cellmodel",
              scroallable: true,
              columnLines: true,
              plugins: [
                {
                  ptype: "cellediting",
                  clicksToEdit: 1,
                },
                {
                  ptype: "gridexporter",
                },
              ],
              viewConfig: {
                enableTextSelection: true,
                emptyText: "<center>" + replaceLocale("데이터가 없습니다.") + "</center>",
                // overItemCls: 'row-over-color-none',
                stripeRows: false,
                getRowClass: function (record) {
                  if (record.get("BOX_NO") != "") {
                    return "boxingBackground";
                  }
                },
              },
              tbar: [
                {
                  xtype: "button",
                  itemId: "btn_SetBoxing",
                  text: replaceLocale("Boxing"),
                  ui: "btnCls_other2",
                },
                {
                  xtype: "button",
                  itemId: "btn_RegPackingList",
                  text: replaceLocale("저장"),
                  iconCls: "far fa-save",
                  margin: "0 5 0 0",
                  ui: "default-small",
                  // hidden: true,
                },
                '->',
                {
                  xtype: 'textfield',
                  itemId: 'tf_BoxSizeName',
                  fieldLabel: '박스사이즈',
                  inputType: 'search',
                  // editable: false,
                  triggers: {
                    search: {
                      cls: 'x-form-search-trigger',
                      hideOnReadOnly: false,
                      handler: 'onOpenWindow',
                    },
                    clear: {
                      cls: 'x-form-clear-trigger',
                      hidden: true,
                      hideOnReadOnly: false,
                      handler: 'onClearTrigger',
                    },
                  },
                  margin: '0 5 0 0',
                },
                {
                  xtype: 'button',
                  text: replaceLocale('일괄적용'),
                  itemId: 'btn_ApplyAll',
                  ui: 'btnCls_other2',
                },
                // {
                //     xtype: 'button',
                //     itemId: 'btn_onDelRegPackingList',
                //     text: replaceLocale('삭제'),
                //     ui: 'btnCls_other2',
                //     // hidden: true,
                // },
              ],
              columns: [
                {
                  xtype: "rownumberer",
                },
                {
                  xtype: "checkcolumn",
                  text: replaceLocale("선택"),
                  dataIndex: "DELETE",
                  headerCheckbox: true,
                  renderer: function (value, meta, record) {
                    if (record.get("BOX_NO") != "") {
                      return;
                    }
                    return new Ext.grid.column.Check().renderer(value);
                  },
                },
                {
                  xtype: "actioncolumn",
                  text: replaceLocale("분할"),
                  width: 50,
                  align: "center",
                  items: [
                    {
                      handler: "onRowCopy",
                      // isDisabled: 'onRowCopyDisabled', // 비활성화 할 경우
                      getClass: function (value, meta, record) {
                        return "far fa-plus-square";
                      },
                    },
                  ],
                },
                {
                  text: replaceLocale("박스번호"),
                  dataIndex: "BOX_NO", //PACKING_NO
                  width: 100,
                  // renderer: 'onRendererPackingNo',
                  editor: null,
                },
                {
                  dataIndex: "PACKING_SEQNO",
                  hidden: true,
                  // hidden: true,
                },
                {
                  text: replaceLocale("품목명"),
                  dataIndex: "MATERIAL_NAME",
                  width: 120,
                },
                {
                  xtype: "numbercolumn",
                  text: replaceLocale("출고의뢰량"),
                  dataIndex: "SHIP_ORDER_QTY",
                  width: 100,
                  editor: null,
                },
                {
                  xtype: "numbercolumn",
                  text: replaceLocale("기Packing수량"),
                  dataIndex: "PACKING_QTY",
                  width: 110,
                  editor: null,
                },
                {
                  xtype: "numbercolumn",
                  text: replaceLocale("미Packing수량"),
                  dataIndex: "PRE_PACKING_QTY2",
                  width: 110,
                  editor: null,
                },
                {
                  xtype: "numbercolumn",
                  text: '<font color="#FF006C">*</font>' + replaceLocale("Packing수량"),
                  dataIndex: "PACKING_QTY2",
                  width: 110,
                  cls: "editColumnCls",
                  renderer: function (value, metaData) {
                    metaData.style = "background-color: #e0f7ff;"; // 밝은 파란색
                    return Ext.util.Format.number(value, "0,000");
                  },
                },
                {
                  xtype: "numbercolumn",
                  text: replaceLocale("BOX수량"),
                  dataIndex: "BOX_QTY2",
                  width: 70,
                  cls: "editColumnCls",
                  renderer: function (value, metaData) {
                    metaData.style = "background-color: #e0f7ff;"; // 밝은 파란색
                    return Ext.util.Format.number(value, "0,000");
                  },
                },
                {
                  text: replaceLocale("C/T No"),
                  dataIndex: "CT_NO",
                  width: 70,
                  editor: {
                    xtype: "textfield",
                    selectOnFocus: true,
                  },
                  cls: "editColumnCls",
                  renderer: function (value, metaData) {
                    metaData.style = "background-color: #e0f7ff;"; // 밝은 파란색
                    return value;
                  },
                },
                {
                  text: replaceLocale("Box_SIZE"),
                  dataIndex: "BOX_SIZE_NAME",
                  width: 100,
                  editor: {
                    xtype: "textfield",
                    itemId: "tf_boxSize",
                    selectOnFocus: true,
                    editable: false,
                    triggers: {
                      search: {
                        cls: "x-form-search-trigger",
                        hideOnReadOnly: false,
                        handler: "onOpenWindow",
                      },
                      clear: {
                        cls: "x-form-clear-trigger",
                        hidden: true,
                        hideOnReadOnly: false,
                        handler: "onClearTrigger",
                      },
                    },
                  },
                  cls: "editColumnCls",
                  renderer: function (value, metaData) {
                    metaData.style = "background-color: #e0f7ff;"; // 밝은 파란색
                    return value;
                  },
                },
                {
                  text: replaceLocale("BOX_SIZE"),
                  dataIndex: "BOX_SIZE",
                  hidden: true,
                },
                {
                  text: replaceLocale("BOX_WEIGHT"),
                  dataIndex: "BOX_WEIGHT",
                  width: 100,
                  editor: {
                    xtype: "textfield",
                    selectOnFocus: true,
                  },
                  cls: "editColumnCls",
                  renderer: function (value, metaData) {
                    metaData.style = "background-color: #e0f7ff;"; // 밝은 파란색
                    return value;
                  },
                },
                {
                  xtype: "datecolumn",
                  text: replaceLocale("패킹일"),
                  dataIndex: "PACKING_DATE",
                  editor: null,
                },
                {
                  text: replaceLocale("Remark"),
                  dataIndex: "REMARK",
                  width: 150,
                  editor: {
                    xtype: "textfield",
                    selectOnFocus: true,
                  },
                  cls: "editColumnCls",
                  renderer: function (value, metaData) {
                    metaData.style = "background-color: #e0f7ff;"; // 밝은 파란색
                    return value;
                  },
                },
                {
                  text: replaceLocale("참조사항"),
                  dataIndex: "BIGO",
                  width: 100,
                  editor: {
                    xtype: "textfield",
                    selectOnFocus: true,
                  },
                  cls: "editColumnCls",
                  renderer: function (value, metaData) {
                    metaData.style = "background-color: #e0f7ff;"; // 밝은 파란색
                    return value;
                  },
                },
                {
                  xtype: "checkcolumn",
                  text: replaceLocale("출하<br>검사<br>요청"),
                  dataIndex: "INSPECT_REQ_FLAG",
                  width: 50,
                  disabled: true,
                },
                {
                  xtype: "actioncolumn",
                  text: replaceLocale("삭제"),
                  width: 50,
                  items: [
                    {
                      iconCls: "x-fas fa-minus-square",
                      handler: "onDeleteRow",
                    },
                  ],
                },
              ],
            },
            {
              xtype: "gridpanel",
              title: replaceLocale("Packing List 현황"),
              itemId: "gridPackingList",
              flex: 1,
              // hidden: true,
              bind: {
                store: "{storePackingList}",
              },
              selModel: "cellmodel",
              columnLines: true,
              plugins: [
                {
                  ptype: "cellediting",
                  clicksToEdit: 1,
                },
                {
                  ptype: "gridexporter",
                },
              ],
              tbar: {
                xtype: 'toolbar',
                layout: {
                  type: 'vbox',
                  align: 'stretch'
                },
                items: [
                  {
                    xtype: 'container',
                    layout: 'hbox',
                    defaults: {
                      margin: '0 8 0 0'   // 오른쪽 여백
                    },
                    items: [
                      // 🔹 1번째 줄
                      {
                        xtype: "textfield",
                        fieldLabel: replaceLocale("거래처"),
                        itemId: "tf_customerName",
                        name: "CUSTOMER_NAME",
                        inputType: "search",
                        valueField: "CUSTOMER_CODE",
                        displayField: "CUSTOMER_NAME",
                        enableKeyEvents: true,
                        triggers: {
                          search: {
                            cls: "x-form-search-trigger",
                            handler: "onSearchCustomer",
                          },
                        },
                        listeners: {
                          keyup: "onKeyUpCustomer",
                          change: function (field, value) {
                            if (field.getValue().length === 0) {
                              field.setCodeValue("");
                            }
                          },
                        },
                      },
                      {
                        xtype: "textfield",
                        itemId: "tf_customerCode",
                        fieldLabel: "거래처코드",
                        hidden: true,
                      },
                      {
                        xtype: "textfield",
                        fieldLabel: replaceLocale("품목명"),
                        itemId: "tf_MaterialCode",
                        name: "MATERIAL_CODE",
                        valueField: "MATERIAL_CODE",
                        displayField: "MATERIAL_NAME",
                        inputType: "search",
                        enableKeyEvents: true,
                        triggers: {
                          search: {
                            cls: "x-form-search-trigger",
                            handler: "onSearchMaterial",
                          },
                        },
                        listeners: {
                          keyup: "onKeyUpMaterial",
                          change: function (field, value) {
                            if (field.getValue().length === 0) {
                              field.setCodeValue("");
                            }
                          },
                        },
                      },
                      {
                        xtype: "textfield",
                        itemId: "tf_itemCode",
                        fieldLabel: "품목코드",
                        hidden: true,
                      },
                      {
                        xtype: "datefield",
                        fieldLabel: replaceLocale("패킹일"),
                        itemId: "PACKING_DATE",
                        value: new Date(),
                        beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
                      },
                      {
                        xtype: "button",
                        itemId: "btn_onBarCodeOutPut",
                        text: replaceLocale("선택건 바코드 출력"),
                        ui: "btnCls_other2",
                        // hidden: true,
                      },
                      {
                        xtype: 'container',
                        flex: 1   // ✅ 오른쪽 밀기 역할
                      },
                      {
                        xtype: "button",
                        itemId: "btn_onView",
                        text: replaceLocale("조회"),
                        ui: "btnCls_other2",
                      },
                      {
                        xtype: "button",
                        itemId: "btn_onUpdate",
                        text: replaceLocale("수정"),
                        ui: "btnCls_other2",
                        // hidden: true,
                      },
                      {
                        xtype: "button",
                        itemId: "btn_onDelete",
                        text: replaceLocale("삭제"),
                        ui: "btnCls_other2",
                        // hidden: true,
                      },
                    ]
                  },
                  {
                    xtype: 'container',
                    layout: 'hbox',
                    defaults: {
                      margin: '0 8 0 0'   // 오른쪽 여백
                    },
                    items: [
                      {
                        xtype: "datefield",
                        fieldLabel: replaceLocale("출고요청일 시작"),
                        itemId: "SHIP_REQ_DATE1",
                        value: new Date(),
                        format: 'Y-m-d',
                        beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
                      },
                      {
                        xtype: "datefield",
                        fieldLabel: replaceLocale("출고요청일 종료"),
                        itemId: "SHIP_REQ_DATE2",
                        value: new Date(),
                        format: 'Y-m-d',
                        beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
                      },
                    ]
                  }
                ]
              },
              // tbar: [
              //
              //   "->",
              //
              // ],
              columns: [
                {
                  xtype: "rownumberer",
                },
                {
                  xtype: "checkcolumn",
                  text: replaceLocale("선택"),
                  headerCheckbox: true,
                  dataIndex: "CHECK",
                  listeners: {
                    beforecheckchange: 'onBeforecheckchange',
                  },
                },
                {
                  text: replaceLocale("Packing No"),
                  dataIndex: "PACKING_NO",
                  align: "center",
                  width: 120,
                },
                {
                  text: replaceLocale("출고<br>의뢰번호"),
                  dataIndex: "SHIP_ORDER_NO",
                  align: "center",
                  width: 100,
                  hidden: true,
                },
                {
                  text: replaceLocale("수주번호"),
                  dataIndex: "ORDER_NO",
                  align: "center",
                  width: 100,
                  hidden: true,
                },
                {
                  text: replaceLocale("품목코드"),
                  dataIndex: "MATERIAL_CODE",
                  align: "center",
                  width: 70,
                },
                {
                  text: replaceLocale("품목명"),
                  dataIndex: "MATERIAL_NAME",
                  width: 130,
                },
                {
                  xtype: "numbercolumn",
                  text: replaceLocale("출고의뢰량"),
                  dataIndex: "SHIP_ORDER_QTY",
                  width: 90,
                  editor: null,
                },

                {
                  xtype: "numbercolumn",
                  text: replaceLocale("Packing<br>수량"),
                  dataIndex: "PACKING_QTY",
                  width: 90,
                  editor: null,
                },
                {
                  xtype: "numbercolumn",
                  text: replaceLocale("BOX수량"),
                  dataIndex: "BOX_QTY",
                  editor: null,
                },
                {
                  text: replaceLocale("C/T No"),
                  dataIndex: "CT_NO",
                  editor: {
                    xtype: "textfield",
                  },
                  cls: "editColumnCls",
                  renderer: function (value, metaData) {
                    metaData.style = "background-color: #e0f7ff;"; // 밝은 파란색
                    return value;
                  },
                },
                {
                  text: replaceLocale("BOX_SIZE"),
                  dataIndex: "BOX_SIZE_NAME",
                  editor: {
                    xtype: "textfield",
                    itemId: "tf_boxSize_List",
                    selectOnFocus: true,
                    editable: false,
                    triggers: {
                      search: {
                        cls: "x-form-search-trigger",
                        hideOnReadOnly: false,
                        handler: "onOpenWindow",
                      },
                      clear: {
                        cls: "x-form-clear-trigger",
                        hidden: true,
                        hideOnReadOnly: false,
                        handler: "onClearTrigger",
                      },
                    },
                  },
                  cls: "editColumnCls",
                  renderer: function (value, metaData) {
                    metaData.style = "background-color: #e0f7ff;"; // 밝은 파란색
                    return value;
                  },
                },
                {
                  text: replaceLocale("BOX_SIZE"),
                  dataIndex: "BOX_SIZE",
                  hidden: true,
                },
                {
                  text: replaceLocale("BOX_WEIGHT"),
                  dataIndex: "BOX_WEIGHT",
                  editor: {
                    xtype: "textfield",
                  },
                  cls: "editColumnCls",
                  renderer: function (value, metaData) {
                    metaData.style = "background-color: #e0f7ff;"; // 밝은 파란색
                    return value;
                  },
                },
                {
                  // xtype: "datecolumn",
                  text: replaceLocale("출고요청일"), //
                  dataIndex: "SHIP_REQ_DATE",
                  editor: null,
                },
                {
                  text: replaceLocale("거래처"), //
                  dataIndex: "CUSTOMER_NAME",
                },
                {
                  text: replaceLocale("Consignee"), //
                  dataIndex: "CONSIGNEE",
                },
                {
                  text: replaceLocale("Remark"),
                  dataIndex: "REMARK",
                  width: 120,
                  editor: {
                    xtype: "textfield",
                  },
                  cls: "editColumnCls",
                  renderer: function (value, metaData) {
                    metaData.style = "background-color: #e0f7ff;"; // 밝은 파란색
                    return value;
                  },
                },
                {
                  text: replaceLocale("참조사항"),
                  dataIndex: "BIGO",
                  width: 120,
                  editor: {
                    xtype: "textfield",
                  },
                  cls: "editColumnCls",
                  renderer: function (value, metaData) {
                    metaData.style = "background-color: #e0f7ff;"; // 밝은 파란색
                    return value;
                  },
                },
                {
                  xtype: "checkcolumn",
                  text: replaceLocale("출하<br>검사<br>요청"), //
                  dataIndex: "INSPECT_REQ_FLAG",
                  disabled: true,
                },
                {
                  xtype: "datecolumn",
                  text: replaceLocale("검사일"), // 검사일 컬럼확인필요
                  dataIndex: "INSPECT_DATE",
                  editor: null,
                },
                {
                  text: replaceLocale("검사결과"),
                  columns: [
                    {
                      xtype: "checkcolumn",
                      text: replaceLocale("품명"),
                      dataIndex: "GD_FLAG1",
                      disabled: true,
                    },
                    {
                      xtype: "checkcolumn",
                      text: replaceLocale("수량"),
                      dataIndex: "GD_FLAG2",
                      disabled: true,
                    },
                    {
                      xtype: "checkcolumn",
                      text: replaceLocale("성적<br>서"),
                      dataIndex: "GD_FLAG3",
                      disabled: true,
                    },
                  ],
                },
                {
                  xtype: 'datecolumn',
                  text: replaceLocale('최종<br>출력일시'),
                  dataIndex: 'BAR_CODE_PRINT_LAST_TIME',
                  format: 'Y/m/d H:i:s',
                },
                {
                  text: replaceLocale("출력자"),
                  dataIndex: "BASE_NAME",
                },
                {
                  xtype: "checkcolumn",
                  text: replaceLocale("삭제"),
                  dataIndex: "DELETE_CHECK",
                },
              ],
            },
          ],
        },
      ],
    },
    {
      xtype: "fieldcontainer",
      layout: "hbox",
      hidden: true,
      items: [
        {
          xtype: "component",
          html: '<form id="viewerForm_WSA415">'
              + '<input name="PACKING_NO">'
              + '<input name="OPMAN_CODE">'
              + "</form>", //TO_DO 생각하기
        },
      ],
    },
  ],
});
