// 표준BOM 역전개
Ext.define('iPlusERP.view.CO.WCO500.WCO505_VW', {
  extend: 'Ext.panel.Panel',
  xtype: 'WCO505_VW',

  controller: 'WCO505_CT',
  viewModel: 'WCO505_ST',

  layout: {
    type: 'vbox',
    align: 'stretch',
  },

  dockedItems: [
    {
      xtype: 'commonToolbar2',
    },
  ],

  items: [
    {
      flex: 1,
      minWidth: 1200,
      layout: {
        type: 'vbox',
        align: 'stretch',
      },
      items: [
        {
          xtype: 'form',
          title: '표준BOM 역전개',
          itemId: 'form_BOM',
          bodyPadding: 5,
          tools: [
            {
              xtype: 'button',
              itemId: 'btn_AllSave',
              text: '최신 BOM구성 일괄반영',
              margin: '0 5 0 0',
              ui: 'btnCls_other2',
            },
            {
              xtype: 'button',
              itemId: 'btn_Move_WCO503_VW',
              text: '표준BOM 등록으로 바로가기',
              margin: '0 5 0 0',
              ui: 'btnCls_other2',
            },
          ],
          items: [
            {
              xtype: 'fieldset',
              title: replaceLocale('품목정보'),
              layout: {
                type: 'vbox',
                align: 'stretch',
              },
              items: [
                {
                  xtype: 'fieldcontainer',
                  flex: 1,
                  layout: {
                    type: 'hbox',
                    align: 'stretch',
                  },
                  items: [
                    {
                      xtype: 'fieldcontainer',
                      flex: 1,
                      layout: {
                        type: 'hbox',
                        align: 'stretch',
                      },
                      defaults: {
                        margin: '0 10 0 0',
                      },
                      items: [
                        {
                          xtype: 'textfield',
                          name: 'MATERIAL_CODE',
                          itemId: 'tf_Material_code',
                          fieldLabel: replaceLocale('품목코드'),
                          editable: false,
                          fieldStyle: 'background-color:#eee;',
                          triggers: {
                            search: {
                              cls: 'x-form-search-trigger',
                              handler: 'onSearchMaterial',
                            },
                          },
                        },
                      ],
                    },
                    {
                      xtype: 'fieldcontainer',
                      flex: 1,
                      layout: {
                        type: 'hbox',
                        align: 'stretch',
                      },
                      defaults: {
                        margin: '0 10 0 0',
                      },
                      items: [
                        {
                          xtype: 'textfield',
                          name: 'MATERIAL_NAME',
                          fieldLabel: '품목명',
                          readOnlyCls: 'fieldReadOnlyCls',
                          readOnly: true,
                        },
                      ],
                    },
                    {
                      xtype: 'fieldcontainer',
                      flex: 1,
                      layout: {
                        type: 'hbox',
                        align: 'stretch',
                      },
                      defaults: {
                        margin: '0 10 0 0',
                      },
                      items: [
                        {
                          xtype: 'textfield',
                          name: 'MATERIAL_SPEC',
                          fieldLabel: '규격',
                          readOnlyCls: 'fieldReadOnlyCls',
                          readOnly: true,
                        },
                      ],
                    },
                    {
                      xtype: 'fieldcontainer',
                      flex: 1,
                      layout: {
                        type: 'hbox',
                        align: 'stretch',
                      },
                      defaults: {
                        margin: '0 10 0 0',
                      },
                    },
                  ],
                },
                {
                  xtype: 'fieldcontainer',
                  flex: 1,
                  layout: {
                    type: 'hbox',
                    align: 'stretch',
                  },
                  items: [
                    {
                      xtype: 'fieldcontainer',
                      flex: 1,
                      layout: {
                        type: 'hbox',
                        align: 'stretch',
                      },
                      defaults: {
                        margin: '0 10 0 0',
                      },
                      items: [
                        {
                          xtype: 'textfield',
                          name: 'MATERIAL_FLAG_NAME',
                          fieldLabel: '품목계정',
                          readOnlyCls: 'fieldReadOnlyCls',
                          readOnly: true,
                        },
                      ],
                    },
                    {
                      xtype: 'fieldcontainer',
                      flex: 1,
                      layout: {
                        type: 'hbox',
                        align: 'stretch',
                      },
                      defaults: {
                        margin: '0 10 0 0',
                      },
                      items: [
                        {
                          xtype: 'textfield',
                          name: 'UNIT_NAME',
                          fieldLabel: '단위',
                          readOnlyCls: 'fieldReadOnlyCls',
                          readOnly: true,
                        },
                      ],
                    },
                    {
                      xtype: 'fieldcontainer',
                      flex: 2,
                      layout: {
                        type: 'hbox',
                        align: 'stretch',
                      },
                      defaults: {
                        margin: '0 10 0 0',
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          xtype: 'panel',
          flex: 1,
          layout: {
            type: 'hbox',
            align: 'stretch',
          },
          items: [
            {
              xtype: 'gridpanel',
              itemId: 'grid_Material',
              flex: 1,
              minHeight: 200,
              bind: '{gridStore_Material}',
              viewConfig: {
                emptyText: '<center>데이터가 없습니다.</center>',
                stripeRows: true,
                enableTextSelection: true,
                getRowClass: function (record) {
                  return record.get('DELETE_FLAG') == '0' ? '' : 'boldText3';
                },
              },
              columns: [
                {
                  xtype: 'rownumberer',
                },
                {
                  xtype: 'checkcolumn',
                  dataIndex: 'CHECK_FLAG',
                  text: '선택',
                  width: 50,
                  headerCheckbox: true,
                },
                {
                  xtype: 'gridcolumn',
                  align: 'center',
                  width: 80,
                  dataIndex: 'MATERIAL_FLAG_NAME',
                  text: '품목</br>계정',
                  renderer: 'onRenderer_Search',
                },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'MATERIAL_CODE',
                  text: '품목코드',
                  align: 'center',
                  width: gColdWidth_MaterialCode,
                  renderer: 'onRenderer_Search',
                },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'MATERIAL_NAME',
                  text: '품목명',
                  width: gColdWidth_MaterialName,
                  renderer: 'onRenderer_Search',
                },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'MATERIAL_SPEC',
                  text: '규격',
                  width: gColdWidth_MaterialSpec,
                  renderer: 'onRenderer_Search',
                },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'PART_NO',
                  text: 'Part No',
                  width: gColdWidth_PartNo,
                  renderer: 'onRenderer_Search',
                },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'MANUFACTORY',
                  text: '제조사',
                  width: gColdWidth_Manufactory,
                  renderer: 'onRenderer_Search',
                },
                //                                {
                //                                    xtype: 'gridcolumn',
                //                                    dataIndex: 'REVISION_NO',
                //                                    text: 'REV No',
                //                                    align: 'center'
                //                                },
                //                                {
                //                                    xtype: 'gridcolumn',
                //                                    dataIndex: 'DOCUMENT_NO',
                //                                    text: 'DOCUMENT No',
                //                                    width: 120,
                //                                },
                //                                {
                //                                    xtype: 'gridcolumn',
                //                                    dataIndex: 'REFERENCE_DRAWING',
                //                                    text: 'REFERENCE<br>DRAWING'
                //                                },
                //                                {
                //                                    xtype: 'datecolumn',
                //                                    dataIndex: 'MAKING_DATE',
                //                                    text: 'MAKING_DATE',
                //                                    width: 120
                //                                },
                //                                {
                //                                    xtype: 'datecolumn',
                //                                    dataIndex: 'REVISION_DATE',
                //                                    text: 'REVISION_DATE',
                //                                },
                //                                {
                //                                    xtype: 'gridcolumn',
                //                                    dataIndex: 'BOM_CHILD_CNT',
                //                                    align: 'center',
                //                                    text: '구성품<br>갯수',
                //                                    width: 80
                //                                },
                //
                //                                {
                //                                    xtype: 'gridcolumn',
                //                                    dataIndex: 'BASE_NAME',
                //                                    text: '등록자',
                //                                    align: 'center'
                //                                },
                //                                {
                //                                    xtype: 'datecolumn',
                //                                    dataIndex: 'OPTIME',
                //                                    text: '등록일'
                //                                },
                //                                {
                //                                    xtype: 'gridcolumn',
                //                                    dataIndex: 'BASE_NAME2',
                //                                    text: '변경자',
                //                                    align: 'center'
                //                                },
                //                                {
                //                                    xtype: 'datecolumn',
                //                                    dataIndex: 'OPTIME2',
                //                                    text: '변경일'
                //                                }
              ],
            },
            {
              xtype: 'tabpanel',
              itemId: 'tabpanel_Main',
              flex: 3,
              activeTab: 0,
              items: [
                {
                  title: '선택 BOM 구성 비교',
                  layout: {
                    type: 'vbox',
                    align: 'stretch',
                  },
                  tbar: [
                    {
                      xtype: 'segmentedbutton',
                      margin: '0 5 0 0',
                      items: [
                        {
                          itemId: 'btn_ViewGrid',
                          iconCls: 'x-fa fa-table',
                          text: '그리드보기',
                          ui: 'default-small',
                          pressed: true,
                        },
                        {
                          itemId: 'btn_ViewTree',
                          iconCls: 'x-fa fa-sitemap',
                          ui: 'default-small',
                          text: '트리보기',
                        },
                      ],
                    },
                    {
                      xtype: 'button',
                      itemId: 'btn_Move_WCO505_VW',
                      ui: 'btnCls_other2',
                      margin: '0 5 0 0',
                      text: 'BOM역전개로 이동',
                    },
                    {
                      xtype: 'displayfield',
                      value:
                        '<span style="color:#c62828;font-weight:bold;">좌측에서 선택한 BOM 구조를 그대로 보여주며 최신 반영 대상만 추가, 변경, 삭제로 표시합니다.</span>',
                      margin: '0 10 0 0',
                    },
                    {
                      xtype: 'button',
                      ui: 'btnCls_other2',
                      text: '자재재고',
                      margin: '0 5 0 0',
                      hidden: true,
                    },
                    {
                      xtype: 'button',
                      ui: 'btnCls_other2',
                      text: '엑셀파일 복사해서 입력하기',
                      margin: '0 5 0 0',
                      hidden: true,
                    },
                    {
                      xtype: 'button',
                      itemId: 'btn_CopyMaterial',
                      ui: 'btnCls_other2',
                      margin: '0 5 0 0',
                      text: '다른제품 표준BOM에서 복사',
                      hidden: true,
                    },
                    {
                      xtype: 'button',
                      itemId: 'btn_ExcelUpload',
                      ui: 'btnCls_other2',
                      margin: '0 5 0 0',
                      text: '엑셀 업로드',
                      hidden: true,
                    },
                    {
                      xtype: 'tbspacer',
                      flex: 1,
                    },
                    {
                      xtype: 'textfield',
                      itemId: 'tf_Search2',
                      fieldLabel: '문자열검색',
                      flex: 1,
                      checkChangeBuffer: 300,
                      enableKeyEvents: true,
                      inputType: 'search',
                    },
                    {
                      xtype: 'textfield',
                      itemId: 'tf_Search3',
                      fieldLabel: '문자열검색',
                      hidden: true,
                      flex: 1,
                      checkChangeBuffer: 300,
                      enableKeyEvents: true,
                      inputType: 'search',
                    },
                  ],
                  items: [
                    {
                      xtype: 'gridpanel',
                      itemId: 'grid_BOM',
                      flex: 1,
                      bind: {
                        store: '{gridStore_BOM}',
                      },
                      selModel: 'cellmodel',
                      columnLines: true,
                      sortableColumns: false,
                      stateful: true,
                      stateId:
                        'WCO505_grid_BOM_V1' +
                        window.sessionStorage.getItem('loginFlagUser'),
                      viewConfig: {
                        enableTextSelection: true,
                        emptyText:
                          '<center>' +
                          replaceLocale('데이터가 없습니다.') +
                          '</center>',
                        overItemCls: 'row-over-color-none',
                        getRowClass: function (record) {
                          if (record.get('CHANGE_TYPE') == '삭제') {
                            return 'RowFontColor1';
                          }
                          // 삭제된 항목
                          if (record.get('DELETE_FLAG') == '1') {
                            return 'RowFontColor1';
                          }
                          // 소유 항목 (수정 불가)
                          if (record.get('OWNER_ITEM_FLAG') == '1') {
                            return 'RowBackColor5';
                          }
                        },
                      },
                      // plugins: [
                      //   {
                      //     ptype: 'cellediting',
                      //     clicksToEdit: 1,
                      //   },
                      //   {
                      //     ptype: 'gridexporter',
                      //   },
                      // ],
                      listeners: {
                        beforeedit: 'onBeforeEdit_Grid',
                      },
                      columns: [
                        {
                          xtype: 'rownumberer',
                          locked: true,
                        },
                        {
                          xtype: 'gridcolumn',
                          align: 'center',
                          width: 70,
                          dataIndex: 'CHANGE_TYPE',
                          text: '변경구분',
                          locked: true,
                          renderer: 'onRenderer_ChangeType',
                        },
                        {
                          xtype: 'gridcolumn',
                          dataIndex: 'CHANGE_SUMMARY',
                          text: '변경내용',
                          width: 220,
                          locked: true,
                          renderer: 'onRenderer_ChangeType',
                        },
                        {
                          xtype: 'gridcolumn',
                          align: 'center',
                          dataIndex: 'BOM_LEVEL',
                          text: '레벨',
                          width: 50,
                          locked: true,
                          renderer: function (value, meta, record) {
                            meta.tdStyle = 'font-weight:bold;';
                            return value;
                          },
                        },
                        {
                          xtype: 'gridcolumn',
                          align: 'center',
                          width: 80,
                          dataIndex: 'MATERIAL_FLAG_NAME',
                          text: '품목</br>계정',
                          locked: true,
                          renderer: 'onRenderer_Search',
                        },
                        {
                          xtype: 'gridcolumn',
                          dataIndex: 'CHILD_CODE',
                          text: '품목코드',
                          align: 'center',
                          width: gColdWidth_MaterialCode,
                          renderer: 'onRenderer_Search',
                        },
                        {
                          xtype: 'gridcolumn',
                          dataIndex: 'MATERIAL_NAME',
                          text: '품목명',
                          width: gColdWidth_MaterialName,
                          renderer: 'onRenderer_Search',
                        },
                        {
                          xtype: 'gridcolumn',
                          dataIndex: 'MATERIAL_SPEC',
                          text: '규격',
                          width: gColdWidth_MaterialSpec,
                          renderer: 'onRenderer_Search',
                        },
                        // {
                        //   xtype: 'gridcolumn',
                        //   dataIndex: 'PART_NO',
                        //   text: 'Part No',
                        //   width: gColdWidth_PartNo,
                        //   renderer: 'onRenderer_Search',
                        // },
                        // {
                        //   xtype: 'gridcolumn',
                        //   dataIndex: 'MANUFACTORY',
                        //   text: '제조사',
                        //   width: gColdWidth_Manufactory,
                        //   renderer: 'onRenderer_Search',
                        // },
                        {
                          xtype: 'numbercolumn',
                          dataIndex: 'NEED_QUNTINITY',
                          format: '0,000.###',
                          text: '소요량',
                          renderer: 'onRenderer_EditableCell',
                          editor: {
                            xtype: 'numberfield',
                            decimalPrecision: 3,
                          },
                        },
                        {
                          xtype: 'gridcolumn',
                          dataIndex: 'BIGO',
                          text: '비고',
                        },
                        {
                          xtype: 'numbercolumn',
                          dataIndex: 'LEAD_TIME',
                          text: '구매소요일',
                          editor: null,
                        },
                        {
                          xtype: 'numbercolumn',
                          dataIndex: 'SAFE_INVOICE',
                          text: '안전재고',
                          editor: null,
                        },
                        {
                          xtype: 'checkcolumn',
                          dataIndex: 'INSPECTFLAG',
                          disabled: true,
                          text: '입고</br>검사',
                        },
                        {
                          xtype: 'datecolumn',
                          dataIndex: 'NOT_PUR_PLAN_DATE',
                          text: '단종예정일',
                          editor: null,
                        },
                        {
                          xtype: 'gridcolumn',
                          dataIndex: 'REG_MAN_NAME',
                          align: 'center',
                          text: '최종등록자',
                        },
                        {
                          xtype: 'datecolumn',
                          align: 'center',
                          dataIndex: 'REG_TIME',
                          text: '최종등록일',
                        },
                        {
                          xtype: 'checkcolumn',
                          dataIndex: 'DELETE_FLAG',
                          disabled: true,
                          text: '삭제</br>여부',
                        },
                      ],
                    },
                    {
                      xtype: 'treepanel',
                      itemId: 'tree_BOM',
                      bind: {
                        store: '{treeStore_BOM}',
                      },
                      flex: 1,
                      rootVisible: true,
                      rowLines: true,
                      useArrows: true,
                      hidden: true,
                      cls: 'treeClsDept',
                      viewConfig: {
                        enableTextSelection: true,
                        emptyText:
                          '<center>' +
                          replaceLocale('데이터가 없습니다.') +
                          '</center>',
                        getRowClass: function (record) {
                          if (record.get('CHANGE_TYPE') == '삭제') {
                            return 'RowFontColor1';
                          } else if (record.get('DELETE_FLAG') == '1') {
                            return 'RowFontColor1';
                          } else if (record.get('OWNER_ITEM_FLAG') == '1') {
                            return 'RowBackColor5';
                          }
                        },
                      },
                      columns: [
                        {
                          xtype: 'treecolumn',
                          text: '품목명',
                          width: 300,
                          sortable: false,
                          dataIndex: 'MATERIAL_NAME',
                          renderer: 'onRenderer_Search2',
                        },
                        {
                          xtype: 'gridcolumn',
                          align: 'center',
                          width: 70,
                          dataIndex: 'CHANGE_TYPE',
                          text: '변경구분',
                          renderer: 'onRenderer_ChangeType',
                        },
                        {
                          xtype: 'gridcolumn',
                          dataIndex: 'CHANGE_SUMMARY',
                          text: '변경내용',
                          width: 220,
                          renderer: 'onRenderer_Search2',
                        },
                        {
                          xtype: 'gridcolumn',
                          align: 'center',
                          width: 80,
                          dataIndex: 'MATERIAL_FLAG_NAME',
                          text: '품목</br>계정',
                          renderer: 'onRenderer_Search2',
                        },
                        {
                          xtype: 'gridcolumn',
                          dataIndex: 'CHILD_CODE',
                          text: '품목코드',
                          align: 'center',
                          width: gColdWidth_MaterialCode,
                          renderer: 'onRenderer_Search2',
                        },
                        {
                          xtype: 'gridcolumn',
                          dataIndex: 'MATERIAL_NAME',
                          text: '품목명',
                          width: gColdWidth_MaterialName,
                          renderer: 'onRenderer_Search2',
                        },
                        {
                          xtype: 'gridcolumn',
                          dataIndex: 'MATERIAL_SPEC',
                          text: '규격',
                          width: gColdWidth_MaterialSpec,
                          renderer: 'onRenderer_Search2',
                        },
                        {
                          xtype: 'gridcolumn',
                          dataIndex: 'PART_NO',
                          text: 'Part No',
                          width: gColdWidth_PartNo,
                          renderer: 'onRenderer_Search2',
                        },
                        {
                          xtype: 'gridcolumn',
                          dataIndex: 'MANUFACTORY',
                          text: '제조사',
                          width: gColdWidth_Manufactory,
                          renderer: 'onRenderer_Search2',
                        },
                        {
                          xtype: 'numbercolumn',
                          dataIndex: 'NEED_QUNTINITY',
                          format: '0,000.###',
                          text: '소요량',
                          editor: {
                            xtype: 'numberfield',
                            decimalPrecision: 3,
                          },
                        },
                        {
                          xtype: 'gridcolumn',
                          dataIndex: 'BIGO',
                          text: '비고',
                        },
                        {
                          xtype: 'numbercolumn',
                          dataIndex: 'LEAD_TIME',
                          text: '구매소요일',
                        },
                        {
                          xtype: 'numbercolumn',
                          dataIndex: 'SAFE_INVOICE',
                          text: '안전재고',
                        },
                        {
                          xtype: 'checkcolumn',
                          dataIndex: 'INSPECTFLAG',
                          disabled: true,
                          text: '입고</br>검사',
                        },
                        {
                          xtype: 'datecolumn',
                          dataIndex: 'NOT_PUR_PLAN_DATE',
                          text: '단종예정일',
                        },
                        {
                          xtype: 'gridcolumn',
                          dataIndex: 'REG_MAN_NAME',
                          align: 'center',
                          text: '최종등록자',
                        },
                        {
                          xtype: 'datecolumn',
                          align: 'center',
                          dataIndex: 'REG_TIME',
                          text: '최종등록일',
                        },
                        {
                          xtype: 'checkcolumn',
                          dataIndex: 'DELETE_FLAG',
                          disabled: true,
                          text: '삭제</br>여부',
                        },
                      ],
                    },
                  ],
                },
                {
                  xtype: 'panel',
                  itemId: 'grid_BOM2',
                  title: '변경이력/첨부파일등록',
                  layout: {
                    type: 'vbox',
                    align: 'stretch',
                  },
                  items: [
                    {
                      xtype: 'gridpanel',
                      itemId: 'grid_02',
                      flex: 1,
                      padding: '10 0 0 0',
                      title: '점검품목 내역',
                      bind: {
                        store: '{gridStore_BOM_Tap2}',
                      },
                      columns: [
                        {
                          xtype: 'rownumberer',
                          style: 'text-align:center;',
                          align: 'center',
                        },
                        {
                          xtype: 'datecolumn',
                          style: 'text-align:center;',
                          dataIndex: 'CHANGE_DATE',
                          text: '변경일',
                          editor: {
                            xtype: 'datefield',
                          },
                        },
                        {
                          xtype: 'gridcolumn',
                          style: 'text-align:center;',
                          dataIndex: 'BIGO',
                          text: '변경내용',
                          width: 350,
                          editor: {
                            xtype: 'textfield',
                          },
                        },
                        {
                          xtype: 'gridcolumn',
                          style: 'text-align:center;',
                          dataIndex: 'OPMAN_CODE',
                          align: 'center',
                          text: '최종 등록자',
                        },
                        {
                          xtype: 'gridcolumn',
                          style: 'text-align:center;',
                          dataIndex: 'OPTIME',
                          format: 'Y-m-d H:i',
                          width: 100,
                          text: '최종 등록일시',
                          renderer: function (value, meta, record) {
                            return Ext.util.Format.date(value, 'Y-m-d H:i');
                          },
                        },
                        {
                          xtype: 'gridcolumn',
                          style: 'text-align:center;',
                          dataIndex: 'FORM_NAME',
                          align: 'center',
                          text: '등록화면',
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
