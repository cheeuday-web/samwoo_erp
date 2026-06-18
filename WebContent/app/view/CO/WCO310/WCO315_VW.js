/***************************************************************************
 * 프로그램명 : 구매자재>기준정보>구매단가 등록 
 * 파  일  명 : WCO315_VW.js
 * 작  성  자 : 박선희
 * 작  성  일 : 2018.11.08
 * 수정이력 
 *    1. 2018.12.12
 *       - 수정자   : 박선희
 *       - 수정내역 : 단가단위 항목 추가
 *    2. 2019.10.16
 *       - 수정자   : 김창영
 *       - 수정내역 : 구매/가공단가 등록 form 삭제, grid 행추가,삭제 추가
 *       

 * 설      명 : 구매단가를 등록하는 view
 ***************************************************************************/
Ext.define("iPlusERP.view.CO.WCO310.WCO315_VW", {
  //WCO315 view 정의
  extend: "Ext.panel.Panel",
  xtype: "WCO315_VW",
  controller: "WCO315_CT", //controller alias : WCO315_CT
  viewModel: {
    type: "WCO315_ST", //viewModel alias : WCO315_ST
  },
  layout: {
    type: "vbox", // layout 세로
    align: "stretch", // 수평방향에서 화면펴준다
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
          items: [
            {
              xtype: "fieldcontainer",
              layout: "hbox",
              defaults: {
                flex: 1,
                margin: "0 5 0 0",
              },
              items: [
                {
                  xtype: "button",
                  ytype: true,
                  text: "검색어",
                  iconAlign: "right",
                  // iconCls: 'x-fa fa-caret-down',
                  ui: "btnCls_other3",
                  menu: {
                    plain: true,
                    defaults: {
                      padding: "5 0 0 0",
                    },
                    items: [
                      {
                        xtype: "textfield",
                        itemId: "tf_MaterialCode",
                        emptyText: "품목코드검색",
                        autoEl: {
                          "data-qtip": "품목코드검색",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "tf_MaterialName",
                        emptyText: "품목명검색",
                        autoEl: {
                          "data-qtip": "품목명검색",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "tf_MaterialSpec",
                        emptyText: "규격검색",
                        autoEl: {
                          "data-qtip": "규격검색",
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: "textfield",
                        itemId: "CUSTOMER_NAME",
                        emptyText: "거래처(기본)검색",
                        autoEl: {
                          "data-qtip": "거래처(기본)검색",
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
                      // {
                      //   xtype: "panel",
                      //   title: "품목계정",
                      //   reference: "panel_01", //panel 고유 이름
                      //   itemId: "panel_01",
                      //   ui: "panelCls_04",
                      //   width: 150, //길이 150
                      //   height: 90, //높이 90
                      //   layout: { type: "vbox", align: "left", pack: "center" }, //컨테이너의 하위 항목 설정
                      //   border: true, //layout 을 나눔
                      //   scrollable: true, //scrollabar 생성
                      // },
                      {
                        xtype: "combobox",
                        itemId: "combo_01",
                        emptyText: "등록여부",
                        autoEl: {
                          "data-qtip": "등록여부",
                        },
                        queryMode: "local",
                        displayField: "CODE_NAME",
                        valueField: "CODE_ID",
                        bind: {
                          store: "{storeCombo_01}",
                        },
                        forceSelection: true,
                        value: 0,
                      },
                      {
                        xtype: "tagfield",
                        itemId: "panel_01",
                        emptyText: "품목계정",
                        autoEl: {
                          "data-qtip": "품목계정",
                        },
                        queryMode: "local",
                        displayField: "CODE_NAME",
                        valueField: "CODE_ID",
                        bind: {
                          store: "{panelStore_MaterialFlag}",
                        },
                        publishes: "value",
                        forceSelection: true,
                        filterPickList: true,
                        editable: true,
                      },
                      {
                        xtype: "toolbar",
                        padding: "5 0",
                        items: [
                          {
                            xtype: "button",
                            itemId: "btn_OptionApply02",
                            ui: "btnCls_other2",
                            text: "적용하기",
                          },
                          "->",
                          {
                            xtype: "button",
                            itemId: "btn_OptionReset02",
                            ui: "btnCls_other3",
                            text: "초기화",
                          },
                        ],
                      },
                    ],
                  },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  items: [
    {
      xtype: "panel",
      flex: 1,
      layout: "border",
      title: "",
      items: [
        {
          xtype: "gridpanel",
          excelTitle: "품목",
          itemId: "grid_Material",
          region: "west",
          width: 300,
          minWidth: 300, //최소길이
          bind: {
            store: "{gridStore_Material}",
          },
          split: true, //크기 수동 조정
          stateful: true,
          stateId: "WCO315_VW_grid_Material_" + window.sessionStorage.getItem("loginFlagUser"),
          viewConfig: {
            emptyText: "<center>데이터가 없습니다.</center>",
            stripeRows: true,
            enableTextSelection: true,
          },
          plugins: [
            {
              ptype: "gridexporter", // 플러그인 필수, 그리드 데이터 내보낼때 사용
            },
          ],
          columns: [
            {
              xtype: "rownumberer",
              text: "No",
            },
            {
              xtype: "gridcolumn",
              width: 50,
              align: "end",
              style: "text-align:center;",
              dataIndex: "CUST_CNT",
              text: "등록</br>갯수",
            },
            {
              xtype: "gridcolumn",
              align: "center",
              style: "text-align:center;",
              dataIndex: "MATERIAL_CODE",
              text: "품목코드",
            },
            {
              xtype: "gridcolumn",
              align: "left",
              style: "text-align:center;",
              dataIndex: "MATERIAL_NAME",
              text: "품목명",
            },
            {
              xtype: "gridcolumn",
              align: "left",
              style: "text-align:center;",
              dataIndex: "MATERIAL_SPEC",
              text: "규격",
            },
            {
              xtype: "gridcolumn",
              align: "left",
              style: "text-align:center;",
              dataIndex: "MANUFACTORY",
              text: "제조사",
            },
            /*{
                            xtype: 'gridcolumn',
                            defaultWidth: 70,
                            dataIndex: 'string',
                            text: '제조사'
                        },*/
            {
              xtype: "gridcolumn",
              align: "left",
              style: "text-align:center;",
              dataIndex: "CUSTOMER_NAME",
              text: "거래처(기본)",
            },
            {
              xtype: "gridcolumn",
              defaultWidth: 75,
              text: "원자재 구매",
              columns: [
                {
                  xtype: "numbercolumn",
                  align: "end",
                  style: "text-align:center;",
                  dataIndex: "INPUT_UPRICE", //컬럼의 dataIndex
                  format: "0,000.0",
                  text: "원화단가",
                },
                {
                  xtype: "numbercolumn",
                  align: "end",
                  style: "text-align:center;",
                  dataIndex: "FOR_UPRICE",
                  format: "0,000.0",
                  text: "외화단가",
                },
              ],
            },
            {
              xtype: "gridcolumn",
              defaultWidth: 75,
              text: "외주가공",
              columns: [
                {
                  xtype: "numbercolumn",
                  style: "text-align:center;",
                  dataIndex: "INPUT_UPRICE2",
                  format: "0,000.0",
                  text: "원화단가",
                },
                {
                  xtype: "numbercolumn",
                  style: "text-align:center;",
                  dataIndex: "FOR_UPRICE2",
                  format: "0,000.0",
                  text: "외화단가",
                },
              ],
            },
            {
              xtype: "gridcolumn",
              width: 60,
              align: "left",
              dataIndex: "ORDER_GBN_NAME",
              text: "발주구분",
            },
            {
              xtype: "numbercolumn",
              width: 50,
              align: "center",
              dataIndex: "CURRENCY_NAME",
              format: "0.0",
              text: "외화</br>통화",
            },
            {
              xtype: "gridcolumn",
              width: 60,
              align: "center",
              dataIndex: "MATERIAL_FLAG_NAME",
              text: "계정구분",
            },
          ],
        },
        {
          xtype: "panel",
          flex: 1,
          region: "center",
          activeTab: 0,
          deferredRender: false, //탭활성화
          scrollable: true,
          layout: {
            type: "vbox",
            align: "stretch",
          },
          items: [
            {
              xtype: "tabpanel",
              flex: 1,
              scrollable: true,
              collapsed: false, // 화면 축소
              collapsible: false,
              activeTab: 0, //활성화될 탭
              deferredRender: false, // 엑셀 export 위해
              items: [
                {
                  xtype: "form",
                  itemId: "form_Unit_Purchase",
                  flex: 1,
                  minWidth: 1320,
                  padding: 10,
                  title: "구매단가",
                  layout: {
                    type: "vbox",
                    align: "stretch",
                  },
                  trackResetOnLoad: true, // form loadRecord시 초기값을 변경해줌
                  items: [
                    {
                      xtype: "gridpanel",
                      scrollable: false,
                      excelTitle: "구매단가",
                      itemId: "grid_Unit_Purchase",
                      columnLines: true,
                      flex: 1,
                      margin: "0 10 0 0",
                      padding: 0,
                      title: "",
                      stateful: true,
                      stateId: "WCO315_VW_grid_Unit_Purchase_" + window.sessionStorage.getItem("loginFlagUser"),
                      bind: {
                        store: "{gridStore_Unit_Purchase}",
                      },
                      viewConfig: {
                        emptyText: "<center>데이터가 없습니다.</center>",
                        stripeRows: true,
                        enableTextSelection: true,
                      },
                      plugins: [
                        {
                          ptype: "cellediting", //그리드 편집 가능
                          clicksToEdit: 1, //편집시 클릭수
                        },
                        {
                          ptype: "gridexporter", // 플러그인 필수
                        },
                      ],
                      dockedItems: [
                        {
                          xtype: "toolbar",
                          dock: "top",
                          margin: 0,
                          padding: "10 0 10 0",
                          items: [
                            {
                              xtype: "button",
                              itemId: "onBtn_New",
                              margin: "0 1 0 0",
                              ui: "btnCls_other2",
                              text: "행추가",
                            },
                            {
                              xtype: "button",
                              itemId: "onBtn_Delete",
                              margin: "0 10 0 0",
                              ui: "btnCls_other2",
                              text: "행삭제",
                            },
                            {
                              xtype: "button",
                              itemId: "btn_AddCustomer01",
                              text: "거래처에서 추가",
                              ui: "btnCls_other2",
                              hidden: true,
                            },
                          ],
                        },
                      ],
                      columns: [
                        {
                          xtype: "rownumberer",
                          text: "No",
                        },
                        {
                          xtype: "checkcolumn",
                          align: "center",
                          style: "text-align:center;",
                          width: 50,
                          dataIndex: "DEFAULT_CUST",
                          text: "기본",
                        },
                        {
                          xtype: "checkcolumn",
                          dataIndex: "AF_FLAG",
                          width: 55,
                          text: replaceLocale("후가공") + "<br>" + replaceLocale("연동"),
                        },
                        {
                          xtype: "gridcolumn",
                          align: "center",
                          style: "text-align:center;",

                          dataIndex: "CUSTOMER_CODE",
                          text: "거래처코드",
                        },
                        {
                          xtype: "gridcolumn",
                          align: "left",
                          style: "text-align:center;",

                          itemId: "tf_CUSTOMER_NAME",
                          dataIndex: "CUSTOMER_NAME",
                          allowBlank: true,
                          text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>거래처명',
                          editor: {
                            xtype: "textfield",
                            itemId: "tf_CustName",
                            name: "tf_CustName",
                            editable: true,
                            selectOnFocus: true,
                            enableKeyEvents: true,
                            triggers: {
                              search: {
                                cls: "x-form-search-trigger",
                                hideOnReadOnly: false,
                                handler: "onOpenWindow_Grid",
                              },
                            },
                          },
                        },
                        {
                          xtype: "gridcolumn",
                          style: "text-align:center;",
                          defaultWidth: 75,
                          allowBlank: true,
                          text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>원자재 구매',
                          columns: [
                            {
                              xtype: "numbercolumn",
                              align: "end",
                              style: "text-align:center;",
                              dataIndex: "INPUT_UPRICE",
                              itemId: "INPUT_UPRICE",
                              format: "0.0",
                              text: "원화단가",
                              editor: {
                                xtype: "textfield", //grid 컬럼 수정가능
                                itemId: "QC_CODE",
                                enableKeyEvents: true,
                                editable: true,
                                triggers: {
                                  clear: {
                                    cls: "x-form-clear-trigger",
                                    hidden: false,
                                    handler: "onClearTrigger",
                                  },
                                },
                              },
                            },
                            {
                              xtype: "numbercolumn",
                              align: "end",
                              style: "text-align:center;",
                              align: "end",
                              dataIndex: "FOR_UPRICE",
                              itemId: "FOR_UPRICE",
                              format: "0.0",
                              text: "외화단가",
                              editor: {
                                xtype: "textfield", //grid 컬럼 수정가능
                                itemId: "QC_CODE",
                                enableKeyEvents: true,
                                editable: true,
                                triggers: {
                                  clear: {
                                    cls: "x-form-clear-trigger",
                                    hidden: false, //true일때 textfield 사라짐
                                    handler: "onClearTrigger",
                                  },
                                },
                              },
                            },
                          ],
                        },
                        {
                          xtype: "gridcolumn",
                          style: "text-align:center;",
                          defaultWidth: 75,
                          text: "외주가공",
                          columns: [
                            {
                              xtype: "numbercolumn",
                              align: "end",
                              style: "text-align:center;",
                              align: "end",
                              dataIndex: "INPUT_UPRICE2",
                              itemId: "INPUT_UPRICE2",
                              format: "0,000.0",
                              text: "원화단가",
                              editor: {
                                xtype: "textfield", //grid 컬럼 수정가능
                                itemId: "QC_CODE",
                                enableKeyEvents: true,
                                editable: true,
                                triggers: {
                                  clear: {
                                    cls: "x-form-clear-trigger",
                                    hidden: false,
                                    handler: "onClearTrigger",
                                  },
                                },
                              },
                            },
                            {
                              xtype: "numbercolumn",
                              align: "end",
                              style: "text-align:center;",
                              dataIndex: "FOR_UPRICE2",
                              itemId: "FOR_UPRICE2",
                              format: "0,000.0",
                              text: "외화단가",
                              editor: {
                                xtype: "textfield", //grid 컬럼 수정가능
                                itemId: "QC_CODE",
                                enableKeyEvents: true,
                                editable: true,
                                triggers: {
                                  clear: {
                                    cls: "x-form-clear-trigger",
                                    hidden: false,
                                    handler: "onClearTrigger",
                                  },
                                },
                              },
                            },
                          ],
                        },
                        {
                          xtype: "gridcolumn",
                          align: "left",
                          style: "text-align:center;",
                          width: 60,
                          itemId: "ORDER_GBN_CODE",
                          dataIndex: "ORDER_GBN_CODE",
                          text: "발주구분",
                          editor: {
                            xtype: "combo",
                            displayField: "GBN_NAME",
                            valueField: "GBN_CODE",
                            queryMode: "local",
                            allowBlank: false,
                            editable: false,
                            enableKeyEvents: true,
                            bind: {
                              store: "{cboStore_OrderGBN}",
                            },
                          },
                          renderer: "onRenderer_GBN", //숫자값을 displayfield 값을 보임
                        },
                        {
                          xtype: "gridcolumn",
                          align: "center",
                          style: "text-align:center;",
                          dataIndex: "UPRICE_UNIT",
                          itemId: "UPRICE_UNIT",
                          text: "단가<br>단위",
                          editor: {
                            xtype: "combo",
                            displayField: "UPRICE_UNIT_NAME",
                            valueField: "UPRICE_UNIT",
                            queryMode: "local",
                            allowBlank: false,
                            editable: false,
                            bind: {
                              store: "{cboStore_PriceUnit}",
                            },
                          },
                          renderer: "onSetUnit", //화면에 번호가 아닌 text 출력
                        },
                        {
                          xtype: "gridcolumn",
                          align: "left",
                          style: "text-align:center;",
                          width: 70,
                          dataIndex: "VAT_FLAG",
                          itemId: "VAT_FLAG",
                          text: "부가세구분",
                          editor: {
                            xtype: "combo",
                            displayField: "CODE_NAME",
                            valueField: "CODE_ID",
                            queryMode: "local",
                            allowBlank: false,
                            editable: false,
                            bind: {
                              store: "{storeCombo_VatFlag}",
                            },
                          },
                          renderer: "onRenderer_VAT_FLAG_NM",
                        },
                        {
                          xtype: "gridcolumn",
                          align: "left",
                          style: "text-align:center;",
                          width: 70,
                          dataIndex: "VAT_IN_FLAG",
                          itemId: "VAT_IN_FLAG",
                          text: "부가세포함",
                          editor: {
                            xtype: "combo",
                            displayField: "CODE_NAME",
                            valueField: "CODE_ID",
                            queryMode: "local",
                            allowBlank: false,
                            editable: false,
                            bind: {
                              store: "{storeCombo_VatInFlag}",
                            },
                          },
                          renderer: "onRenderer_VAT_IN_FLAG_NM",
                        },
                        {
                          xtype: "gridcolumn",
                          align: "center",
                          style: "text-align:center;",
                          width: 60,
                          dataIndex: "CURRENCY_CODE",
                          itemId: "CURRENCY_CODE",
                          text: "외화통화",
                          editor: {
                            xtype: "combo",
                            displayField: "CODE_NAME",
                            valueField: "CODE_",
                            //                                						value: '000001',
                            queryMode: "local",
                            allowBlank: false,
                            editable: false,
                            bind: {
                              store: "{cboStore_Currency}",
                            },
                          },
                          renderer: "onRenderer_CODE",
                        },
                        {
                          xtype: "datecolumn",
                          align: "center",
                          style: "text-align:center;",
                          dataIndex: "APPLY_DATE",
                          text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>적용일',
                          format: "Y-m-d", //날짜형식
                          editor: {
                            xtype: "datefield",
                            format: "Ymd",
                            selectOnFocus: true,
                            allowblank: false,
                          },
                          exportRenderer: true, //정의된 renderer 사용
                        },
                        {
                          xtype: "gridcolumn",
                          align: "center",
                          style: "text-align:center;",
                          dataIndex: "BASE_NAME",
                          text: "처리자",
                        },
                        {
                          xtype: "gridcolumn",
                          align: "center",
                          style: "text-align:center;",
                          dataIndex: "OPTIME",
                          text: "처리일시",
                          width: 120,
                          exportRenderer: true,
                          renderer: function (value) {
                            if (value.replace(/\s/g, "") != "") {
                              // (\s는 공백일치, g는 문자열 전체 검색  value에 있는 공백을 없앰) '' 빈값이 아닐때
                              value =
                                value.substring(0, 4) +
                                "-" +
                                value.substring(4, 6) +
                                "-" +
                                value.substring(6, 8) +
                                " " +
                                value.substring(8, 10) +
                                ":" +
                                value.substring(10, 12);
                            } //0000-00-00-00-00 표현
                            return value; //value 반환
                          },
                        },
                      ],
                    },
                  ],
                },
                {
                  xtype: "panel",
                  flex: 1,
                  title: "구매단가 이력",
                  layout: {
                    type: "vbox",
                    align: "stretch",
                  },

                  items: [
                    {
                      xtype: "gridpanel",
                      excelTitle: "구매단가 이력",
                      itemId: "grid_UnitPurchase_Records",
                      flex: 1,
                      height: 500,
                      padding: 0,
                      stateful: true,
                      stateId: "WCO315_VW_grid_UnitPurchase_Records_" + window.sessionStorage.getItem("loginFlagUser"),

                      bind: {
                        store: "{gridStore_UnitPurchase_Records}",
                      },
                      viewConfig: {
                        emptyText: "<center>데이터가 없습니다.</center>",
                        stripeRows: true,
                        enableTextSelection: true,
                      },
                      plugins: [
                        {
                          ptype: "gridexporter", // 플러그인 필수
                        },
                      ],
                      columns: [
                        {
                          xtype: "rownumberer",
                          style: "text-align:center;",
                          align: "center",
                          dataIndex: "string",
                          text: "No",
                        },
                        {
                          xtype: "gridcolumn",
                          align: "center",
                          style: "text-align:center;",
                          dataIndex: "CUSTOMER_CODE",
                          text: "거래처코드",
                        },
                        {
                          xtype: "gridcolumn",
                          align: "left",
                          style: "text-align:center;",
                          dataIndex: "CUSTOMER_NAME",
                          text: "거래처명",
                        },
                        {
                          xtype: "gridcolumn",
                          style: "text-align:center;",
                          defaultWidth: 75,
                          text: "원자재 구매",
                          columns: [
                            {
                              xtype: "numbercolumn",
                              align: "end",
                              style: "text-align:center;",
                              dataIndex: "INPUT_UPRICE",
                              format: "0,000.0",
                              text: "원화단가",
                            },
                            {
                              xtype: "numbercolumn",
                              align: "end",
                              style: "text-align:center;",
                              dataIndex: "FOR_UPRICE",
                              format: "0,000.0",
                              text: "외화단가",
                            },
                          ],
                        },
                        {
                          xtype: "gridcolumn",
                          style: "text-align:center;",
                          defaultWidth: 75,
                          text: "외주가공",
                          columns: [
                            {
                              xtype: "numbercolumn",
                              align: "end",
                              style: "text-align:center;",
                              dataIndex: "INPUT_UPRICE2",
                              format: "0.0",
                              text: "원화단가",
                            },
                            {
                              xtype: "numbercolumn",
                              align: "end",
                              style: "text-align:center;",
                              dataIndex: "FOR_UPRICE2",
                              format: "0.0",
                              text: "외화단가",
                            },
                          ],
                        },
                        {
                          xtype: "gridcolumn",
                          align: "left",
                          style: "text-align:center;",
                          width: 60,
                          dataIndex: "ORDER_GBN_NAME",
                          text: "발주구분",
                        },
                        {
                          xtype: "gridcolumn",
                          align: "left",
                          style: "text-align:center;",
                          width: 70,
                          dataIndex: "VAT_FLAG_NM",
                          text: replaceLocale("부가세구분"),
                        },
                        {
                          xtype: "gridcolumn",
                          align: "left",
                          style: "text-align:center;",
                          width: 100,
                          dataIndex: "VAT_IN_FLAG_NM",
                          text: replaceLocale("부가세포함여부"),
                        },
                        {
                          xtype: "gridcolumn",
                          align: "center",
                          style: "text-align:center;",
                          width: 60,
                          dataIndex: "CODE_NAME_FULL",
                          text: "외화통화",
                        },
                        {
                          xtype: "datecolumn",
                          align: "center",
                          style: "text-align:center;",
                          align: "center",
                          dataIndex: "APPLY_DATE",
                          text: "적용일",
                          format: "Y-m-d",
                          editor: {
                            xtype: "datefield",
                            format: "Ymd",
                            selectOnFocus: true, //필드 텍스트 자동선택
                          },
                          exportRenderer: true,
                        },
                        {
                          xtype: "gridcolumn",
                          align: "center",
                          style: "text-align:center;",
                          dataIndex: "BASE_NAME",
                          text: "처리자",
                        },
                        {
                          xtype: "datecolumn",
                          align: "center",
                          dataIndex: "OPTIME",
                          text: "처리일시",
                          exportRenderer: true,
                          width: 120,
                          renderer: function (value) {
                            if (value.replace(/\s/g, "") != "") {
                              value =
                                value.substring(0, 4) +
                                "-" +
                                value.substring(4, 6) +
                                "-" +
                                value.substring(6, 8) +
                                " " +
                                value.substring(8, 10) +
                                ":" +
                                value.substring(10, 12);
                            }
                            return value;
                          },
                        },
                      ],
                    },
                  ],
                },
                {
                  xtype: "panel",
                  flex: 1,
                  title: "입고내역",
                  layout: {
                    type: "vbox",
                    align: "stretch",
                  },
                  items: [
                    {
                      xtype: "gridpanel",
                      excelTitle: "입고내역",
                      itemId: "grid_IN_History",
                      flex: 1,
                      height: 500,
                      padding: 0,
                      stateful: true,
                      stateId: "WCO315_VW_grid_IN_History_" + window.sessionStorage.getItem("loginFlagUser"),

                      dockedItems: [
                        {
                          xtype: "toolbar",
                          dock: "top",
                          padding: "10 0 10 0",
                          items: [
                            {
                              xtype: "datefield",
                              margin: "0 10 1 0",
                              fieldLabel: "입고일",
                              labelAlign: "right",
                              labelSeparator: " ",
                              itemId: "date",
                              labelWidth: 70,
                              editable: false,
                              value: new Date(), //현재 날짜
                              listeners: {
                                //하나 이상의 이벤트 핸들러
                                afterrender: function (value) {
                                  var settingDate = new Date();
                                  settingDate.setMonth(settingDate.getMonth() - 1); //현재 달에서 -한달
                                  this.setValue(settingDate); //datefield에 현재 날짜 셋팅
                                },
                              },
                            },
                            {
                              xtype: "displayfield",
                              margin: "0 10 1 0",
                              labelSeparator: " ",
                              value: "~",
                            },
                            {
                              xtype: "datefield",
                              margin: "0 25 1 0",
                              fieldLabel: "",
                              labelAlign: "right",
                              labelSeparator: " ",
                              itemId: "date_01",
                              labelWidth: 70,
                              editable: false,
                              enableKeyEvents: true,
                              value: new Date(),
                            },
                            {
                              xtype: "button",
                              itemId: "btnInHistory",
                              margin: "0 1 0 0",
                              text: "조회",
                            },
                          ],
                        },
                      ],
                      bind: {
                        store: "{gridStore_History}",
                      },
                      plugins: [
                        {
                          ptype: "gridexporter", // 플러그인 필수
                        },
                      ],
                      columns: [
                        {
                          xtype: "rownumberer",
                          align: "center",
                          dataIndex: "string",
                          text: "No",
                        },
                        {
                          dataIndex: "INPUT_NO",
                          text: "입고번호",
                        },
                        {
                          xtype: "datecolumn",
                          align: "center",
                          dataIndex: "INPUT_DATE",
                          text: "입고일",
                        },
                        {
                          xtype: "gridcolumn",
                          dataIndex: "CUSTOMER_NAME",
                          text: "구매처",
                        },
                        {
                          xtype: "gridcolumn",
                          dataIndex: "MATERIAL_CODE",
                          text: "품목코드",
                        },
                        {
                          xtype: "gridcolumn",
                          dataIndex: "MATERIAL_NAME",
                          text: "품목명",
                        },
                        {
                          xtype: "gridcolumn",
                          dataIndex: "MATERIAL_SPEC",
                          text: "규격",
                        },
                        {
                          xtype: "numbercolumn",
                          defaultWidth: 60,
                          align: "center",
                          dataIndex: "DRAWING_NO",
                          text: "도면번호",
                        },
                        {
                          xtype: "numbercolumn",
                          dataIndex: "INPUT_QTY",
                          text: "입고수량",
                        },
                        {
                          xtype: "numbercolumn",
                          dataIndex: "INPUT_UPRICE",
                          text: "입고단가",
                        },
                        {
                          xtype: "numbercolumn",
                          dataIndex: "INPUT_AMT",
                          text: "입고금액",
                        },
                        {
                          xtype: "gridcolumn",
                          dataIndex: "BASE_NAME",
                          text: "처리자",
                        },
                        {
                          xtype: "datecolumn",
                          align: "center",
                          dataIndex: "OPTIME",
                          text: "처리일시",
                          width: 120,
                          exportRenderer: true,
                          renderer: function (value) {
                            return Ext.Date.format(value, "Y/m/d H:i");
                          },
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
});
