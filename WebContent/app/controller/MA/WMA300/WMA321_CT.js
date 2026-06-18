Ext.define( "iPlusERP.controller.MA.WMA300.WMA321_CT", {
  extend: "Ext.app.ViewController",

  alias: "controller.WMA321_CT",
  rSelect: 0,
  isThere: true,
  rRecord: false,
  rCustCode: "",
  rCustName: "",
  rSelectKey: false,
  rCustKey: "",

  init: function () {
    this.control( {
      WMA321_VW: {},
      "WMA321_VW fieldset textfield": {},
      "WMA321_VW #grid_OutExe1": {
        select: this.onSelect,
        itemdblclick: this.onitemdblclick,
      },
      "WMA321_VW #grid_OutExe2": {
        edit: this.onEdit,
        select: this.onSelect,
        itemdblclick: this.onitemdblclick,
        beforeedit: this.onBeforeEdit_grid_OutExe2,
      },
      "WMA321_VW #grid_OutExe1 checkcolumn ": {
        beforecheckchange: this.onBeforeCheckChange,
        checkchange: this.onCheckChange,
      },
      "WMA321_VW button": {
        click: "onBtnClick",
      },
      "WMA321_VW grid textfield": {
        keydown: this.onKeydown_Grid,
      },
      "WMA321_VW textfield ": {
        keyup: this.onKeyUp,
        change: this.onChange,
      },
      "WMA321_VW combo": {
        select: this.onSelect_Combo,
      },
      "WMA321_VW datefield": {
        change: this.onChange,
      },
    } );

    this.onInit();
  },

  onBeforeEdit_grid_OutExe2: function ( editor, context, eOpts ) {
    var me = this;

    var record = context.record;
    var fieldName = context.field;
    var value = context.value;

    var inputVcFlag = record.get( 'INPUT_VC_FLAG' );
    var inputNo = record.get( 'INPUT_NO' );
    // 1. 매입마감이 된 경우 (1) -> 모든 컬럼 수정 불가
    if ( inputVcFlag == '1' || inputVcFlag == 1 ) {
      showToast( TITLE_ERROR, '매입마감된 데이터는 수정할 수 없습니다.' );
      return false;
    }
    // 2. 매입마감 전(0)이면서 입고번호가 있는 경우
    if ( ( inputVcFlag == '0' || inputVcFlag == 0 ) && !Ext.isEmpty( inputNo ) ) {
      // 입고량(kg)과 입고량 컬럼만 허용, 나머지는 차단
      if ( fieldName !== 'INPUT_UNIT_QTY' && fieldName !== 'INPUT_QTY' ) {
        showToast( TITLE_ERROR, '입고등록된 경우 입고량(kg)과 입고량만 수정할 수 있습니다.' );
        return false;
      }
    }

    return true;
  },

  onSelect_Combo: function ( field ) {
    var me = this;

    switch ( field.name ) {
      case "CURRENCY_CODE": {
        var form = field.up( "form" ).getForm();

        if ( field.getValue() ) {
          me.onGetCurrencyRate( form, field.getDisplayValue() );

          var grid = me.getView().down( "#grid_OutExe2" );
          var store = grid.getStore();

          store.each( function ( record ) { } );
        }
      }
    }
  },
  onSetCombo_Currency: function () {
    var me = this;

    var store = me.getViewModel().getStore( "storeCombo_Currency" );
    store.load( {
      params: {
        CUR_FLAG: "1",
      },
    } );
  },
  onBtn_MoveOutPlan: function ( btn ) {
    var me = this;

    var isThere = false;

    var selectGrid = me.getView().down( "#grid_OutExe1" );
    var selectStore = selectGrid.getStore();

    var outGrid = me.getView().down( "#grid_OutExe2" );
    var outStore = outGrid.getStore();
    var selectRecrods = [];

    var form = me.getView().down( "#form_Main" ).getForm();
    // 폼의 최초 세팅값을 다시 설정함.
    var fields = form.getFields().items;
    Ext.each( fields, function ( field ) {
      field.originalValue = field.beginValue;
    } );

    for ( var i = 0; i < selectStore.getCount(); i++ ) {
      var record = selectStore.getAt( i );
      var cRecord = record.copy( null );

      if ( record.get( "CHECK_FLAG" ) ) {
        isThere = true;

        var searchRecord = outStore.findRecord( "RECORD_KEY", record.get( "RECORD_KEY" ) );

        if ( !searchRecord ) {
          cRecord.set( "INPUT_NO", "" );
          cRecord.set( "INPUT_SEQNO", 0 );

          cRecord.data.INPUT_DATE = Ext.util.Format.date( me.getView().down( "#df_INPUT_DATE" ).getValue(), "Ymd" );
          cRecord.set( "IUD", "IU" );
          cRecord.set( "OPMAN_CODE", gUserId );
          cRecord.set( "INPUT_UPRICE", record.get( "INPUT_UPRICE" ) );
          cRecord.set( "INPUT_QTY", record.get( "ENABLE_QTY" ) );
          cRecord.set( "INPUT_UNIT_QTY", record.get( "FAKE_UNIT_QTY" ) );
          cRecord.set( "INPUT_AMOUNT", record.get( "INPUT_AMT" ) );
          cRecord.set( "VALUE_ADDED_TAX", record.get( "VALUE_ADDED_TAX" ) );
          cRecord.set(
            "INPUT_TOTAL_AMT",
            parseFloat( record.get( "INPUT_AMT" ) ) + parseFloat( record.get( "VALUE_ADDED_TAX" ) )
          );
          cRecord.set( "REMARK", record.get( "REMARK" ) );
          cRecord.set( "INPUT_VC_FLAG", "0" );
          cRecord.set( "MANUFACTURE_DATE", "" );
          cRecord.set( "EXPIRE_DATE", "" );
          cRecord.set( "FACTORY_CODE", gFactoryCode );
          cRecord.set( "WL_CODE", "000000" );
          cRecord.set( "WL_NMAE", "미적용" );
          selectRecrods.push( cRecord );
        }
      }
    }

    if ( !isThere ) {
      Ext.Msg.alert( "알림", "입고처리대상을 선택하세요." );
      return;
    }

    if ( form.findField( "INPUT_NO" ).getValue() != "" ) {
      if ( outStore.getCount() > 0 ) {
        outStore.removeAll();
        outStore.clearData();
      }
    }

    outStore.add( selectRecrods );

    //리셋은 맨 마지막에 처리
    form.reset();

    me.rSelectKey = false;
    form.findField( "INPUT_DATE" ).setValue( getServerDateSync() );
    // form.findField("SELECT_CUSTOMER_CODE").setValue(me.rCustCode);
    // form.findField("SELECT_CUSTOMER_NAME").setValue(me.rCustName);
    me.getView().down( "#tf_SelectCustCode" ).setValue( me.rCustCode );
    me.getView().down( "#tf_SelectCustName" ).setValue( me.rCustName );
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onitemdblclick()
   * 내용설명 : 대상을 더블클릭 하여 적용시킨다
   *-------------------------------------------------------------------------*/
  onitemdblclick: function ( view, record, item, index, e, eOpts ) {
    var me = this;

    // 선택(CHECK_FLAG) 컬럼 더블클릭 시 로직 실행 방지
    var cell = e.getTarget( '.x-grid-cell' );
    if ( cell ) {
      var header = view.getHeaderByCell( cell );
      if ( header && header.dataIndex === 'CHECK_FLAG' ) {
        return;
      }
    }
    var selectGrid = me.getView().down( "#grid_OutExe1" );
    var selectStore = selectGrid.getStore();

    var outGrid = me.getView().down( "#grid_OutExe2" );
    var outStore = outGrid.getStore();

    var form = me.getView().down( "#form_Main" ).getForm();
    var selectRecrods = [];

    var cRecord = record.copy( null );

    //하단 자재출고등록 리스트 삭제기능.
    if ( view.grid.ownerGrid.itemId == "grid_OutExe2" ) {
      if ( me.getView().down( "#tfInputNo" ).getValue() == "" ) {
        Ext.MessageBox.show( {
          title: "알림",
          msg: " 입고 처리대상에서 삭제하시겠습니까?",
          buttons: Ext.Msg.YESNO,
          icon: Ext.MessageBox.INFO,
          buttonText: {
            yes: "예(Y)",
            no: "아니요(N)",
          },
          fn: function ( btn ) {
            if ( btn == "yes" ) {
              outStore.remove( record );
            } else if ( btn == "no" ) {
              return false;
            }
          },
        } );
      }

      if ( outStore.getCount() == 0 ) {
        form.reset();
        me.getView().down( "#df_INPUT_DATE" ).setValue( getServerDateSync() );
        outStore.removeAll();
        outStore.clearData();

        me.rCustCode = "";
        me.rCustName = "";
        me.rCustKey = "";
        // form.findField("SELECT_CUSTOMER_CODE").setValue(me.rCustCode);
        // form.findField("SELECT_CUSTOMER_NAME").setValue(me.rCustName);
        me.getView().down( "#tf_SelectCustCode" ).setValue( me.rCustCode );
        me.getView().down( "#tf_SelectCustName" ).setValue( me.rCustName );

        // selectStore.each(function (record, index) {
        //   record.set("SELECT", false);
        // });
      }

      return true;
    }

    var cRec = outStore.findRecord( "RECORD_KEY", record.get( "RECORD_KEY" ) );

    if ( cRec ) {
      return false;
    }
    //더블클릭시 입고번호가 존재할경우 그리드를 클리어한다.
    if ( view.grid.ownerGrid.itemId == "grid_OutExe1" ) {
      if ( form.findField( "INPUT_NO" ).getValue() != "" ) {
        if ( outStore.getCount() > 0 ) {
          me.getView().down( "#tfInputNo" ).setValue( null );
          outStore.removeAll();
          outStore.clearData();

          var tabpanel = me.getView().down( "#tabpanel_Main" );
          tabpanel.items.items[ 1 ].setDisabled( true );
        }
      }
    }

    var qty = record.get( "ENABLE_QTY" );
    var uprice = record.get( "INPUT_UPRICE" );
    var amount = record.get( "ENABLE_QTY" ) * record.get( "INPUT_UPRICE" );
    var tax = record.get( "ENABLE_QTY" ) * record.get( "INPUT_UPRICE" ) * 0.1;
    var VAT_DFLAG = record.get( "VAT_DFLAG" );
    var VAT_DGBN = record.get( "VAT_DGBN" );
    var form = me.getView().down( "#form_Main" ).getForm();

    if ( form.findField( "INPUT_NO" ).getValue() != "" ) {
      if ( outStore.getCount() > 0 ) {
        console.log( "--1111" );
        me.onNew();

        if ( VAT_DFLAG == "1" ) {
          if ( VAT_DGBN == "0" ) {
            cRecord.set( "INPUT_AMOUNT", amount / 1.1, { dirty: false } );
            cRecord.set( "VALUE_ADDED_TAX", amount - amount / 1.1, { dirty: false } );
          } else {
            cRecord.set( "INPUT_NO", "", { dirty: false } );
            cRecord.set( "INPUT_SEQNO", 0, { dirty: false } );
            cRecord.set( "INPUT_AMOUNT", amount, { dirty: false } );
            cRecord.set( "VALUE_ADDED_TAX", tax, { dirty: false } );
          }
        } else {
          cRecord.set( "INPUT_AMOUNT", amount, { dirty: false } );
          cRecord.set( "VALUE_ADDED_TAX", 0, { dirty: false } );
        }

        cRecord.set( "INPUT_QTY", record.get( "ENABLE_QTY" ) );
        cRecord.set( "INPUT_UNIT_QTY", record.get( "FAKE_UNIT_QTY" ) );

        cRecord.set( "INPUT_NO", "", { dirty: false } );
        cRecord.set( "INPUT_SEQNO", 0, { dirty: false } );
        cRecord.set( "REMARK", record.get( "REMARK" ), { dirty: false } );
        selectRecrods.push( cRecord );

        me.rSelectKey = false;
        form.findField( "INPUT_DATE" ).setValue( getServerDateSync() );
        outStore.add( selectRecrods );

        me.rCustCode = record.get( "CUSTOMER_CODE" );
        me.rCustName = record.get( "CUSTOMER_NAME" );
        me.getView().down( "#tf_SelectCustCode" ).setValue( me.rCustCode );
        me.getView().down( "#tf_SelectCustName" ).setValue( me.rCustName );

        me.rCustKey = record.get( "CUSTOMER_KEY" );
      } else {
        console.log( "--2222" );
        if ( VAT_DFLAG == "1" ) {

          if ( VAT_DGBN == "0" ) {
            cRecord.set( "INPUT_AMOUNT", amount / 1.1, { dirty: false } );
            cRecord.set( "VALUE_ADDED_TAX", amount - amount / 1.1, { dirty: false } );
          } else {
            cRecord.set( "INPUT_AMOUNT", amount, { dirty: false } );
            cRecord.set( "VALUE_ADDED_TAX", tax, { dirty: false } );
          }
        } else {
          cRecord.set( "INPUT_AMOUNT", amount, { dirty: false } );
          cRecord.set( "VALUE_ADDED_TAX", 0, { dirty: false } );
        }
        cRecord.set( "INPUT_QTY", record.get( "ENABLE_QTY" ) );
        cRecord.set( "INPUT_NO", "", { dirty: false } );
        cRecord.set( "INPUT_SEQNO", 0 ), { dirty: false };
        cRecord.set( "REMARK", record.get( "REMARK" ) );
        selectRecrods.push( cRecord );

        me.rSelectKey = false;
        form.findField( "INPUT_DATE" ).setValue( getServerDateSync() );
        outStore.add( selectRecrods );

        me.rCustCode = record.get( "CUSTOMER_CODE" );
        me.rCustName = record.get( "CUSTOMER_NAME" );
        me.getView().down( "#tf_SelectCustCode" ).setValue( me.rCustCode );
        me.getView().down( "#tf_SelectCustName" ).setValue( me.rCustName );

        me.rCustKey = record.get( "CUSTOMER_KEY" );
      }
    } else {
      console.log( "--3333" );
      if ( me.rCustKey ) {
        if ( me.rCustKey != record.get( "CUSTOMER_KEY" ) ) {
          console.log( "--4444" );
          Ext.MessageBox.show( {
            title: "알림",
            msg: "구매처를 변경하시겠습니까?",
            buttons: Ext.Msg.YESNO,
            icon: Ext.MessageBox.WARNING,
            buttonText: {
              yes: "예(Y)",
              no: "아니요(N)",
            },
            fn: function ( btn ) {
              if ( btn == "yes" ) {
                me.onNew();

                if ( VAT_DFLAG == "1" ) {
                  if ( VAT_DGBN == "0" ) {
                    cRecord.set( "INPUT_AMOUNT", amount / 1.1, { dirty: false } );
                    cRecord.set( "VALUE_ADDED_TAX", amount - amount / 1.1 ), { dirty: false };
                    cRecord.set( "INPUT_TOTAL_AMT", amount, { dirty: false } );
                  } else {
                    cRecord.set( "INPUT_AMOUNT", amount, { dirty: false } );
                    cRecord.set( "VALUE_ADDED_TAX", tax, { dirty: false } );
                    cRecord.set( "INPUT_TOTAL_AMT", amount + tax, { dirty: false } );
                  }
                } else {
                  cRecord.set( "INPUT_AMOUNT", amount, { dirty: false } );
                  cRecord.set( "VALUE_ADDED_TAX", 0, { dirty: false } );
                }

                cRecord.set( "INPUT_QTY", record.get( "ENABLE_QTY" ) );
                cRecord.set( "INPUT_UNIT_QTY", record.get( "FAKE_UNIT_QTY" ) );
                cRecord.set( "INPUT_NO", "", { dirty: false } );
                cRecord.set( "INPUT_SEQNO", 0, { dirty: false } );
                cRecord.set( "REMARK", record.get( "REMARK" ), { dirty: false } );
                selectRecrods.push( cRecord );

                me.rSelectKey = false;
                // form.loadRecord(selectRecrods[0]);
                form.findField( "INPUT_DATE" ).setValue( getServerDateSync() );
                outStore.add( selectRecrods );

                //체크를 해제한다.
                for ( var i = 0; i < selectStore.getCount() - 1; i++ ) {
                  var rec = selectStore.getAt( i );
                  if ( rec.get( "CHECK_FLAG" ) ) {
                    rec.set( "CHECK_FLAG", false );
                  }
                }

                me.rCustCode = record.get( "CUSTOMER_CODE" );
                me.rCustName = record.get( "CUSTOMER_NAME" );
                me.getView().down( "#tf_SelectCustCode" ).setValue( me.rCustCode );
                me.getView().down( "#tf_SelectCustName" ).setValue( me.rCustName );
                me.rCustKey = record.get( "CUSTOMER_KEY" );
              } else {
                return true;
              }
            },
          } );
        } else {
          console.log( "--5555" );
          if ( VAT_DFLAG == "1" ) {
            if ( VAT_DGBN == "0" ) {
              cRecord.set( "INPUT_AMOUNT", amount / 1.1, { dirty: false } );
              cRecord.set( "VALUE_ADDED_TAX", amount - amount / 1.1, { dirty: false } );
              cRecord.set( "INPUT_TOTAL_AMT", amount, { dirty: false } );
            } else {
              cRecord.set( "INPUT_AMOUNT", amount, { dirty: false } );
              cRecord.set( "VALUE_ADDED_TAX", tax, { dirty: false } );
              cRecord.set( "INPUT_TOTAL_AMT", amount + tax, { dirty: false } );
            }
          } else {
            cRecord.set( "INPUT_AMOUNT", amount, { dirty: false } );
            cRecord.set( "VALUE_ADDED_TAX", 0, { dirty: false } );
            cRecord.set( "INPUT_TOTAL_AMT", amount, { dirty: false } );
          }

          cRecord.set( "INPUT_QTY", record.get( "ENABLE_QTY" ) );
          cRecord.set( "INPUT_UNIT_QTY", record.get( "FAKE_UNIT_QTY" ) );
          cRecord.set( "INPUT_NO", "", { dirty: false } );
          cRecord.set( "INPUT_SEQNO", 0, { dirty: false } );
          cRecord.set( "REMARK", record.get( "REMARK" ) );
          selectRecrods.push( cRecord );

          me.rSelectKey = false;
          form.findField( "INPUT_DATE" ).setValue( getServerDateSync() );
          outStore.add( selectRecrods );

          me.rCustCode = record.get( "CUSTOMER_CODE" );
          me.rCustName = record.get( "CUSTOMER_NAME" );
          // form.findField("SELECT_CUSTOMER_CODE").setValue(me.rCustCode);
          // form.findField("SELECT_CUSTOMER_NAME").setValue(me.rCustName);
          me.getView().down( "#tf_SelectCustCode" ).setValue( me.rCustCode );
          me.getView().down( "#tf_SelectCustName" ).setValue( me.rCustName );
          me.rCustKey = record.get( "CUSTOMER_KEY" );
        }
      } else {
        console.log( "--6666" );
        if ( VAT_DFLAG == "1" ) {
          if ( VAT_DGBN == "0" ) {
            cRecord.set( "INPUT_AMOUNT", amount / 1.1, { dirty: false } );
            cRecord.set( "VALUE_ADDED_TAX", amount - amount / 1.1, { dirty: false } );
            cRecord.set( "INPUT_TOTAL_AMT", amount, { dirty: false } );
          } else {
            cRecord.set( "INPUT_AMOUNT", amount, { dirty: false } );
            cRecord.set( "VALUE_ADDED_TAX", tax, { dirty: false } );
            cRecord.set( "INPUT_TOTAL_AMT", amount + tax, { dirty: false } );
          }
        } else {
          cRecord.set( "INPUT_AMOUNT", amount ), { dirty: false };
          cRecord.set( "VALUE_ADDED_TAX", 0, { dirty: false } );
          cRecord.set(
            "INPUT_TOTAL_AMT",
            parseFloat( record.get( "INPUT_AMT" ) ) + parseFloat( record.get( "VALUE_ADDED_TAX" ), { dirty: false } )
          );
        }

        cRecord.set( "INPUT_QTY", record.get( "ENABLE_QTY" ) );
        cRecord.set( "INPUT_UNIT_QTY", record.get( "FAKE_UNIT_QTY" ) );
        cRecord.set( "INPUT_NO", "", { dirty: false } );
        cRecord.set( "INPUT_SEQNO", 0, { dirty: false } );
        cRecord.set( "REMARK", "" );
        selectRecrods.push( cRecord );

        me.rCustCode = record.get( "CUSTOMER_CODE" );
        me.rCustName = record.get( "CUSTOMER_NAME" );
        // form.findField("SELECT_CUSTOMER_CODE").setValue(me.rCustCode);
        // form.findField("SELECT_CUSTOMER_NAME").setValue(me.rCustName);
        me.getView().down( "#tf_SelectCustCode" ).setValue( me.rCustCode );
        me.getView().down( "#tf_SelectCustName" ).setValue( me.rCustName );
        me.rCustKey = record.get( "CUSTOMER_KEY" );
        me.rSelectKey = false;
        form.findField( "INPUT_DATE" ).setValue( getServerDateSync() );
        outStore.add( selectRecrods );
      }
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onKeyUp()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onKeyUp: function ( field, event, eOpts ) {
    var me = this;
    console.log( field.itemId );
    if ( event.getKey() == event.ENTER ) {
      switch ( field.itemId ) {
        case "tfSallerName":
          var win;
          if ( !win ) {
            win = Ext.create( "iPlusERP.view.common.window.FrmCO203_Window" );
            win.getController().pCtrl = me;
            win.getController().pLocation = field; // field(=textfield전체)를 위치를 win창에 보내기
            win.getController().pParam1 = field.getValue();
            win.getController().pParam2 = "";
            //						win.down('#tf_Search').setValue( field.getValue() );
            win.getController().onView();
          }
          win.show();

          break;

        case "tfSearchSallerName":
          var win;
          console.log( "**************************455655**********" );
          if ( !win ) {
            win = Ext.create( "iPlusERP.view.common.window.AddCustomer" );
            win.getController().pCtrl = me;
            win.getController().pLocation = field; // field(=textfield전체) 위치를 win창에 보내기
            win.getController().onSetSearchName( field.getValue() );
            win.getController().pSingleFlag = true; //체크박스 추가
            win.getController().onView();
          }
          win.show();
          // if (!win) {
          //   console.log("******************1111111111******************");
          //   win = Ext.create("iPlusERP.view.common.window.FrmCO203_Window");
          //   win.getController().pCtrl = me;
          //   win.getController().pLocation = field; // field(=textfield전체)를 위치를 win창에 보내기
          //   win.getController().pParam1 = field.getValue();
          //   win.getController().pParam2 = "";
          //   //						win.down('#tf_Search').setValue( field.getValue() );
          //   win.getController().onView();
          // }
          // win.show();

          break;
        case "tf_Search":
        case "searchProjectName":
          var win;
          me.onView();

          break;
      }
    }
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onSelect()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onSelect: function ( grid, record, index, eOpts ) {
    var me = this;

    me.rSelect = index;
    me.rRecord = record;
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onClearTrigger_Grid()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onClearTrigger_Grid: function ( field ) {
    var me = this;

    var grid = field.up( "grid" );
    var sm = grid.getSelectionModel().getSelection()[ 0 ];

    switch ( field.dataIndex ) {
      case "CUSTOMER_NAME": {
        field.setValue( "" );
        sm.set( "CUSTOMER_CODE", "" );
        sm.set( "CUSTOMER_NAME", "" );
        break;
      }
      case "WAREHOUSE_NAME": {
        field.setValue( "" );
        sm.set( "WAREHOUSE_CODE", "" );
        sm.set( "WAREHOUSE_NAME", "" );
        break;
      }
    }
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onKeydown_Grid()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onKeydown_Grid: function ( field, event ) {
    var me = this;

    var grid = field.up( "grid" );
    var sm = grid.getSelectionModel().getSelection()[ 0 ];

    switch ( field.dataIndex ) {
      case "CUSTOMER_NAME": {
        if ( event.getKey() == "13" && field.getValue().length > 0 ) {
          var win;
          if ( !win ) {
            win = Ext.create( "iPlusERP.view.common.window.FrmCO203_Window" );
            win.getController().pCtrl = me;
            win.getController().pLocation = grid;
            win.getController().pParam1 = field.getValue();
            win.getController().pParam2 = "";
            win.getController().onView();
            win.on( "close", function () {
              if ( win.getController().rCloseFlag != "1" ) {
                me.onClearTrigger_Grid( field );
              }
            } );
          }
          win.show();
        }
        break;
      }
      case "WAREHOUSE_NAME": {
        if ( event.getKey() == "13" && field.getValue().length > 0 ) {
          var win;

          if ( !win ) {
            win = Ext.create( "iPlusERP.view.CO.WCO100.WCO104_WIN01" );
            //						win.getController().pCtrl = me;
            //						win.getController().pLocation = grid;
            //						win.getController().pParam1 = field.getValue();
            //						win.getController().pParam2 = '';
            //						win.getController().onView();
            //						win.on("close", function() {
            //							if (win.getController().rCloseFlag != '1') {
            //								me.onClearTrigger_Grid(field);
            //							}
            //						});
            win.getController().pCtrl = me;
            win.getController().pLocation = grid;
            win.getController().pSingleFlag = "1";
            win.getController().pParam1 = field.getValue();
            win.getController().pParam2 = "";
            win.getController().onView();
          }
          win.show();
        }
        break;
      }
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onBtnClick()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onBtnClick: function ( btn ) {
    var me = this;

    switch ( btn.itemId ) {
      case "btnCopy": {
        me.onBtn_CopyMaterial( btn ); //
        break;
      }
      case "btn_AddMaterial": {
        me.onBtn_AddMaterial( btn ); // 품목임의추가
        break;
      }
      case "btn_LabelPrint": {
        me.onBtn_LabelPrint( btn ); // 품목임의추가
        break;
      }
      case "btn_Apply": {
        me.onBtn_Menu_Click( btn ); // 접수일 적용
        break;
      }
      case "btn_MoveOutPlan": {
        me.onBtn_MoveOutPlan( btn );
        break;
      }
      case "btn_CurrencyApply": {
        me.onBtn_CurrencyApply( btn );
        break;
      }
      case "btn_CurrencyClear": {
        me.onBtn_CurrencyClear( btn );
        break;
      }
      case "btn_Search": {
        me.onView_SearchField( btn ); // 검색어로 조회
        break;
      }
      case "btn_SearchReset": {
        me.onReset_SearchField( btn ); // 검색어 초기화
        break;
      }
    }
  },

  onReset_SearchField: function ( btn ) {
    var me = this;

    btn.up( "button" ).setText( "검색어" );

    me.getView().down( "#searchProjectName" ).setValue( "" );
  },
  onView_SearchField: function ( btn ) {
    var me = this;

    var search1 = me.getView().down( "#searchProjectName" ).getValue();
    if ( search1 ) {
      btn.up( "button" ).setText( "검색어 설정됨" );
    } else {
      btn.up( "button" ).setText( "검색어" );
    }

    var menu = btn.up( "toolbar" ).ownerCt;
    menu.hide();

    me.onView();
  },
  onBtn_Menu_Click: function ( menu ) {
    var me = this;

    var btn = menu.up( "button" );

    if ( btn.itemId == "btn_SearchDate01" ) {
      me.onSet_BtnText( btn, "가입고일", menu );
    }
  },

  onBtn_CurrencyApply: function ( btn ) {
    var me = this;
    var store = me.getView().down( "#grid_OutExe2" ).getStore();

    store.each( function ( record, index ) {
      //외화금액 계산
      var qty = record.get( "INPUT_UNIT_QTY" );
      var fuprice = record.get( "INPUT_FUPRICE" );
      var currency_rate = me.getView().down( "#nf_CURRENCY_RATE" ).getValue();
      var famt = qty * fuprice;
      var uprice = fuprice * currency_rate;
      var input_amout = famt * currency_rate;
      var vatFlag = record.get( "VAT_DFLAG" );
      var vatGbn = record.get( "VAT_DGBN" );

      record.set( "INPUT_FAMT", famt, { dirty: false } );
      record.set( "INPUT_UPRICE", uprice, { dirty: false } );

      if ( vatFlag == "1" ) {
        //과세
        if ( vatGbn == "0" ) {
          //포함
          var input_tot_amt = qty * uprice;
          var input_amt = parseInt( ( qty * uprice ) / 1.1 );
          var input_taxamt = input_tot_amt - input_amt;

          record.set( "INPUT_AMT", input_amt, { dirty: false } );
          record.set( "INPUT_VAT_AMT", input_taxamt, { dirty: false } );
        } else {
          //미포함
          record.set( "INPUT_AMT", qty * uprice );
          record.set( "INPUT_VAT_AMT", qty * uprice * 0.1 );
        }
      } else {
        //영세, 면세
        record.set( "INPUT_AMT", qty * uprice );
        record.set( "INPUT_VAT_AMT", 0 );
      }
    } );
  },
  onBtn_CurrencyClear: function ( btn ) {
    var me = this;
    var store = me.getView().down( "#grid_OutExe2" ).getStore();

    store.each( function ( record, index ) { } );
  },
  onSet_BtnText: function ( btn, defaultText, menu ) {
    var me = this;

    var settingDate = getServerDateSync(),
      toDate = getServerDateSync(),
      fromDate = getServerDateSync(),
      gubun = menu.gubun;

    if ( gubun == "00" ) {
      settingText = defaultText;
      fromDate.setMonth( fromDate.getMonth() - 1 );

      if ( btn.itemId == "btn_SearchDate02" || btn.itemId == "btn_SearchDate03" ) {
        toDate = null;
        fromDate = null;
      }
      me.getView()
        .down( "#" + btn.dfLink + "_ToDate" )
        .setValue( toDate );
      me.getView()
        .down( "#" + btn.dfLink + "_FromDate" )
        .setValue( fromDate );
    } else {
      if ( gubun == "01" ) {
        fromDate.setDate( fromDate.getDate() );
      } else if ( gubun == "02" ) {
        fromDate.setDate( fromDate.getDate() - 7 );
      } else if ( gubun == "03" ) {
        fromDate.setMonth( fromDate.getMonth() - 1 );
      } else if ( gubun == "04" ) {
        fromDate.setFullYear( fromDate.getFullYear() - 1 );
      } else if ( gubun == "05" ) {
        toDate = me
          .getView()
          .down( "#" + btn.dfLink + "_ToDate" )
          .getValue();
        fromDate = me
          .getView()
          .down( "#" + btn.dfLink + "_FromDate" )
          .getValue();
        menu.ownerCt.hide();
      }

      me.getView()
        .down( "#" + btn.dfLink + "_ToDate" )
        .setValue( toDate );
      me.getView()
        .down( "#" + btn.dfLink + "_FromDate" )
        .setValue( fromDate );

      toDate = me
        .getView()
        .down( "#" + btn.dfLink + "_ToDate" )
        .getValue();
      fromDate = me
        .getView()
        .down( "#" + btn.dfLink + "_FromDate" )
        .getValue();

      settingText =
        defaultText + " " + Ext.util.Format.date( fromDate, "Y/m/d" ) + "~" + Ext.util.Format.date( toDate, "Y/m/d" );
    }

    btn.setText( settingText );

    me.onView();
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onBtn_LabelPrint()
   * 내용설명 : 품목추가
   *-------------------------------------------------------------------------*/
  onBtn_LabelPrint: function ( btn ) {
    var me = this;

    var grid = me.getView().down( "#grid_01" );
    var sm = grid.getSelectionModel().getSelection()[ 0 ];
    var store = grid.getStore();

    if ( sm.get( "INPUT_NO" ) == "" ) {
      showToast( "알림", "입고 저장후, 출력할 수 있습니다." );
      return;
    }

    var url = reportUrl + "MA/WMA300/WMA321_REPORT.jsp?";

    var w = window.open( "", "viewer" );

    var form = document.getElementById( "printForm_WMA321" );
    form.action = url;
    form.target = "viewer";
    form.method = "post";

    form.FACTORY_CODE.value = gFactoryCode;
    form.INPUT_NO.value = sm.get( "INPUT_NO" );
    form.OPMAN_CODE.value = gUserId;

    form.submit();
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onBtn_AddMaterial()
   * 내용설명 : 품목추가
   *-------------------------------------------------------------------------*/
  onBtn_AddMaterial: function ( btn ) {
    var me = this;

    var cnt = 0;
    var store = me.getView().down( "#grid_01" ).getStore();

    var win;

    if ( !win ) {
      win = Ext.create( "iPlusERP.view.common.window.common_Material_PopUp" );
      win.getController().pCtrl = me;
      win.getController().pLocation = me.getView().down( "#grid_01" );
      win.getController().pParam1 = "B";
      win.getController().pParam2 = "";
      win.getController().pParam5 = "";
      win.getController().pParam6 = "";
      win.getController().pParam7 = "0";
      win.getController().onView();
    }
    win.show();
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_Material()
   * 내용설명 : 품목추가 세부항목 그리드에 표시
   *-------------------------------------------------------------------------	*/
  onSet_Material: function ( grid, pStore ) {
    var me = this;
    var arrayItems = [];

    var store = me.getView().down( "#grid_01" ).getStore();
    var MaterialNames = "";
    var NowDate = Ext.util.Format.date( me.getView().down( "#dtInputDate" ).getValue(), "Ymd" );

    pStore.each( function ( record, index ) {
      var record = {
        FACTORY_CODE: gFactoryCode,
        VIEW_LOT_NO: "",
        SYSTEM_LOT_NO: "",
        CHECK_FLAG: false,
        INPUT_VC_FLAG: false,
        INPUT_NO: "",
        INPUT_SEQNO: 0,
        CUSTOMER_CODE: "",
        CUSTOMER_NAME: "",
        ORDER_NO: "",
        ORDER_SEQNO: 0,
        DELIVERY_DATE: Ext.util.Format.date( me.getView().down( "#df_INPUT_DATE" ).getValue(), "Y-m-d" ),
        ORDER_DATE: Ext.util.Format.date( me.getView().down( "#df_INPUT_DATE" ).getValue(), "Y-m-d" ),
        ORDER_EMP_CODE: gUserId,
        ORDER_EMP_NAME: gBaseName,
        EXPIRE_DATE: Ext.util.Format.date( me.getView().down( "#df_INPUT_DATE" ).getValue(), "Y-m-d" ),
        MANUFACTURE_DATE: Ext.util.Format.date( me.getView().down( "#df_INPUT_DATE" ).getValue(), "Y-m-d" ),
        ORDER_QTY: 0,
        ORDER_UPRICE: 0,
        ORDER_AMOUNT: 0,
        INPUT_AMOUNT: 0,
        INSPECT_QTY: 0,
        INPUT_QTY: 0,
        INPUT_UPRICE: 0,
        VALUE_ADDED_TAX: 0,
        WAREHOUSE_CODE: "",
        WAREHOUSE_NAME: "",
        REMARK: "",
        MATERIAL_CODE: record.get( "MATERIAL_CODE" ),
        MATERIAL_NAME: record.get( "MATERIAL_NAME" ),
        MATERIAL_SPEC: record.get( "MATERIAL_SPEC" ),
        UNIT: record.get( "UNIT" ),
        UNIT_NAME: record.get( "UNIT_NAME" ),
        OPMAN_CODE: gUserId,
        USE_CODE: me.getView().down( "#tfUseCode" ).getValue(),
        USE_NAME: me.getView().down( "#tfUseName" ).getValue(),
        INSPECT_NO: "",
        INSPECT_SEQNO: 0,
        FAKE_INPUT_NO: "",
        FAKE_INPUT_SEQNO: 0,
        WL_CODE: "",
        INPUT_DATE: Ext.util.Format.date( me.getView().down( "#dtInputDate" ).getValue(), "Y-m-d" ),
        INPUT_EMP_CODE: "",
        INPUT_DEPT_CODE: "",
        ANY_FLAG: "0",
        IRU: "",
      };
      arrayItems.push( record );
    } );
    store.add( arrayItems );
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onBeforeCheckChange()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onBeforeCheckChange: function ( checkcolumn, rowIndex, checked, record, e, eOpts ) {
    var me = this;

    var form = me.getView().down( "#form_Main" ).getForm();

    console.log( "me.rCustKey: ", me.rCustKey );
    console.log( "record.get(CUSTOMER_KEY): ", record.get( "CUSTOMER_KEY" ) );

    if ( me.rCustKey != "" ) {
      if ( me.rCustKey != record.get( "CUSTOMER_KEY" ) ) {
        Ext.MessageBox.show( {
          title: "알림",
          msg:
            replaceLocale( "여러 구매처(제조업체)를 선택할 수 없습니다." ) +
            "<br>" +
            replaceLocale( "선택하신 구매처로 변경할까요?" ),

          buttons: Ext.Msg.YESNO,
          icon: Ext.MessageBox.WARNING,
          buttonText: {
            yes: "예(Y)",
            no: "아니요(N)",
          },
          fn: function ( btn ) {
            if ( btn == "yes" ) {
              var grid = checkcolumn.view;
              var store = grid.getStore();

              record.set( "CHECK_FLAG", true );
              store.each( function ( record, index ) {
                if ( rowIndex != index ) {
                  record.set( "CHECK_FLAG", false );
                }
              } );
              grid.getSelectionModel().select( rowIndex );

              var outStore = me.getViewModel().getStore( "gridStore_OutExe2" );
              if ( outStore.getCount() > 0 ) {
                outStore.removeAll();
                outStore.clearData();
              }

              me.onNew();

              me.rCustCode = record.get( "CUSTOMER_CODE" );
              me.rCustName = record.get( "CUSTOMER_NAME" );
              me.rCustKey = record.get( "CUSTOMER_KEY" );
              // form.findField("SELECT_CUSTOMER_CODE").setValue(me.rCustCode);
              // form.findField("SELECT_CUSTOMER_NAME").setValue(me.rCustName);
              me.getView().down( "#tf_SelectCustCode" ).setValue( me.rCustCode );
              me.getView().down( "#tf_SelectCustName" ).setValue( me.rCustName );
            }
          },
        } );
        return false;
      }
    } else {
      me.rCustCode = record.get( "CUSTOMER_CODE" );
      me.rCustName = record.get( "CUSTOMER_NAME" );
      me.rCustKey = record.get( "CUSTOMER_KEY" );
      // form.findField("SELECT_CUSTOMER_CODE").setValue(me.rCustCode);
      // form.findField("SELECT_CUSTOMER_NAME").setValue(me.rCustName);
      me.getView().down( "#tf_SelectCustCode" ).setValue( me.rCustCode );
      me.getView().down( "#tf_SelectCustName" ).setValue( me.rCustName );
    }
  },

  onCheckChange: function ( checkcolumn, rowIndex, checked, record, e, eOpts ) {
    var me = this;

    var grid = checkcolumn.view;
    var store = grid.getStore();
    var record = store.getAt( rowIndex );
    var Cnt = 0;
    var store_02 = me.getView().down( "#grid_OutExe2" ).getStore();

    var form = me.getView().down( "#form_Main" ).getForm();
    grid.getSelectionModel().select( rowIndex );

    for ( var i = 0; i < store.getCount(); i++ ) {
      var rec = store.getAt( i );

      if ( rec.get( "CHECK_FLAG" ) ) {
        Cnt++;
      }
    }
    if ( Cnt == 0 ) {
      if ( store_02.getCount() == 0 ) {
        console.log( "--1111" );
        me.rCustCode = "";
        me.rCustName = "";
        me.rCustKey = "";
        // form.findField("SELECT_CUSTOMER_CODE").setValue("");
        // form.findField("SELECT_CUSTOMER_NAME").setValue("");
        me.getView().down( "#tf_SelectCustCode" ).setValue( me.rCustCode );
        me.getView().down( "#tf_SelectCustName" ).setValue( me.rCustName );
      } else {
        console.log( "--2222" );
        me.onNew()
      }
    } else {
      console.log( "--3333" );

      me.rCustCode = record.get( "CUSTOMER_CODE" );
      me.rCustName = record.get( "CUSTOMER_NAME" );
      me.rCustKey = record.get( "CUSTOMER_KEY" );

      // form.findField("SELECT_CUSTOMER_CODE").setValue(me.rCustCode);
      // form.findField("SELECT_CUSTOMER_NAME").setValue(me.rCustName);
      me.getView().down( "#tf_SelectCustCode" ).setValue( me.rCustCode );
      me.getView().down( "#tf_SelectCustName" ).setValue( me.rCustName );
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onEdit()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onEdit: function ( editor, context, eOpts ) {
    var me = this;
    if ( editor.grid.itemId == "grid_OutExe2" ) {
      console.log( "INPUT_VC_FLAG: ", context.record.get( "INPUT_VC_FLAG" ) );
      if ( !context.record.get( "INPUT_VC_FLAG" ) ) {
        if ( context.record.get( "UNIT_CODE" ) === "002" ) {
          var qty = context.record.get( "INPUT_UNIT_QTY" );
        } else {
          var qty = context.record.get( "INPUT_QTY" );
        }

        var uprice = context.record.get( "INPUT_UPRICE" );
        var amount = qty * context.record.get( "INPUT_UPRICE" );
        var tax = qty * context.record.get( "INPUT_UPRICE" ) * 0.1;

        // --VAT_DFLAG : 1.과세, 2.영세, 3.면세
        // --VAT_DGBN : 0.미포함, 1.포함
        console.log( "VAT_DFLAG: ", context.record.get( "VAT_DFLAG" ) );
        if ( context.record.get( "VAT_DFLAG" ) == "1" ) {
          console.log( "VAT_DGBN", context.record.get( "VAT_DGBN" ) );
          if ( context.record.get( "VAT_DGBN" ) == "1" ) {
            context.record.set( "INPUT_AMOUNT", amount / 1.1 );
            context.record.set( "VALUE_ADDED_TAX", amount - amount / 1.1 );
          } else {
            context.record.set( "INPUT_AMOUNT", amount );
            context.record.set( "VALUE_ADDED_TAX", tax );
          }
        } else {
          context.record.set( "INPUT_AMOUNT", amount );
          context.record.set( "VALUE_ADDED_TAX", 0 );
        }
      } else if ( context.field == "INPUT_FUPRICE" ) {
      }
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onInit(obj)
   * 내용설명 : 초기값 설정
   *-------------------------------------------------------------------------*/
  onInit: function () {
    var me = this;

    me.onSetCombo_Factory();
    //		me.onSetCombo_InputRegType();
    me.getView().down( "#tfCustChargeName" ).setValue( gBaseName );
    me.onSetCombo_Currency(); // 외화통화
    me.onSet_ClosingDate(); //수불관리 적용전까지 주서처리함.
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_ClosingDate()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onSet_ClosingDate: function () {
    var me = this,
      store = this.getViewModel().getStore( "store_ClosingDate" );

    store.load( {
      params: {
        FACTORY_CODE: gFactoryCode, // 사업장 코드
      },
      callback: function ( records, operation, success ) {
        if ( success ) {
          if ( records ) {
            me.getView()
              .down( "#tf_ClosingDate" )
              .setValue( records[ 0 ].get( "FINISH_DAY" ).replace( /-/gi, "" ).substring( 0, 8 ) );
            me.getView()
              .down( "#tf_Info" )
              .setValue(
                "<i class='fa fa-info-circle' aria-hidden='true'></i> 입출고 마감일은 " +
                records[ 0 ].get( "FINISH_DAY" ).substring( 0, 10 ) +
                " 입니다."
              );
          }
        }
      },
    } );
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onNew(obj)
   * 내용설명 : 신규
   *-------------------------------------------------------------------------*/
  onNew: function () {
    var me = this;

    me.rSelectKey = false;
    me.rRecord = false;

    var form = me.getView().down( "#form_Main" );

    // 폼의 최초 세팅값을 다시 설정함.
    var fields = form.getForm().getFields().items;
    Ext.each( fields, function ( field ) {
      field.originalValue = field.beginValue;
    } );

    form.getForm().reset();

    var outStore = me.getViewModel().getStore( "gridStore_OutExe2" );
    if ( outStore.getCount() > 0 ) {
      outStore.removeAll();
      outStore.clearData();
    }

    me.getView().down( "#df_INPUT_DATE" ).setValue( getServerDateSync() );

    //		var tabpanel = me.getView().down('#tabpanel_Main');
    //		tabpanel.items.items[1].setDisabled(true);
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSetCombo_Factory(obj)
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onSetCombo_Factory: function () {
    var me = this;

    var store = this.getViewModel().getStore( "cboStore_Factory" );
    store.load( {
      extraParams: {
        SYS_ID: window.localStorage.getItem( "sysId" ),
        LANG_CD: window.localStorage.getItem( "lang" ),
        CODE_ID1: "301", // 사업장 코드
      },
      callback: function ( records, operation, success ) {
        if ( success ) {
          me.getView().down( "#cboFactory" ).setValue( gFactoryCode );
        }
      },
    } );
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSetCombo_InputRegType(obj)
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onSetCombo_InputRegType: function () {
    var me = this;

    var store = this.getViewModel().getStore( "cboStore_InputRegType" );
    store.load( {
      params: {
        CODE_ID1: "126",
      },
      callback: function ( records, operation, success ) {
        if ( success ) {
          me.getView().down( "#cboInputRegType" ).setValue( "2" ); //미등록 세팅
        }
      },
    } );
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onOpenWindow()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onOpenWindow: function ( c ) {
    var me = this;
    console.log( c.itemId );
    if ( c.itemId == "tfSallerName" ) {
      var win;
      if ( !win ) {
        win = Ext.create( "iPlusERP.view.common.window.FrmCO203_Window" );
        win.getController().pCtrl = me;
        win.getController().pLocation = c; // field(=textfield전체)를 위치를 win창에 보내기
        win.getController().pParam1 = "";
        win.getController().pParam2 = "";
        win.getController().onView();
      }
      win.show();
    } else if ( c.itemId == "col_warehouseName" ) {
      var win;
      if ( !win ) {
        win = Ext.create( "iPlusERP.view.common.window.AddWareHouse" );
        win.getController().pCtrl = me;
        win.getController().pLocation = c.up( "grid" );
        win.getController().pSingleFlag = true;
        win.getController().pTypeFlag = "1,3"; // TYPE_FLAG(1:제품창고 2:생산창고 3:자재창고 4:협력업체)
        win.getController().pNotUseFlag = "0"; // 불용재고
      }
      win.show();
    } else if ( c.itemId == "tfUseName" ) {
      var win;

      if ( !win ) {
        win = Ext.create( { xtype: "FrmSY108_Window" } );
        win.fireEvent( "setView", me, "426", c );
      }
      win.show();
    } else if ( c.itemId == "tfSearchSallerName" ) {
      var win;
      if ( !win ) {
        win = Ext.create( "iPlusERP.view.common.window.AddCustomer" );
        win.getController().pCtrl = me;
        win.getController().pLocation = c; // field(=textfield전체) 위치를 win창에 보내기
        win.getController().pParam1 = "";
        win.getController().pParam2 = "";
        win.getController().onView();
      }
      win.show();
    }

    if ( c.dataIndex == "CUSTOMER_NAME" ) {
      var win;
      if ( !win ) {
        win = Ext.create( "iPlusERP.view.common.window.FrmCO203_Window" );
        win.getController().pCtrl = me;
        win.getController().pLocation = c.up( "grid" ); // field(=textfield전체)를 위치를 win창에 보내기
        win.getController().pParam1 = "";
        win.getController().pParam2 = "";
        win.getController().onView();
      }
      win.show();
    } else if ( c.dataIndex == "USE_NAME" ) {
      var win;
      if ( !win ) {
        win = Ext.create( { xtype: "FrmSY108_Window" } );
        win.fireEvent( "setView", me, "426", c );
      }
      win.show();
    } else if ( c.itemId == "col_LocationName" ) {
      var win;
      if ( !win ) {
        win = Ext.create( "iPlusERP.view.common.window.AddLocation" );
        win.getController().pCtrl = me;
        win.getController().pLocation = c.up( "grid" );
        win.getController().pSingleFlag = true;
        win.getController().pWareHouseCode = me.rRecord.get( "WAREHOUSE_CODE" );
        win.getController().pMaterialCode = "";
        win.getController().pGubun = "0";
      }
      win.show();
    } else if ( c.itemId == "tfSearchSallerName" ) {
      var win;
      if ( !win ) {
        win = Ext.create( "iPlusERP.view.common.window.AddCustomer" );
        win.getController().pCtrl = me;
        win.getController().pLocation = c; // field(=textfield전체) 위치를 win창에 보내기
        win.getController().pParam1 = "";
        win.getController().pParam2 = "";
        win.getController().onView();
      }
      win.show();
    } else if ( c.itemId == "tfInputNo" ) {
      var win = Ext.create( "Ext.window.Window", {
        title: "입고현황",
        width: "80%",
        height: "80%",
        closeToolText: "닫기",
        layout: "fit",
        modal: true,
        resizable: false,
        scrollable: true,
        monitorResize: true,
        items: [
          {
            xtype: "WMA331_VW",
          },
        ],
        bbar: [
          "->", // 오른쪽 정렬
          {
            text: replaceLocale( "조회" ),
            ui: "btnCls_other2",
            handler: function () {
              win.down( "WMA331_VW" ).getController().onView();
            },
          },
          {
            text: replaceLocale( "닫기" ),
            ui: "btnCls_other2",
            handler: function () {
              win.close(); // 창 닫기 동작
            },
          },
        ],
      } );
      win.show();
      win.down( "commonToolbar2" ).setHidden( true );
      win.down( "WMA331_VW" ).down( "#cboFactory" ).setValue( gFactoryCode );
      win.down( "WMA331_VW" ).down( "#cboFactory" ).setReadOnly( true );
      win.down( "WMA331_VW" ).down( "#btn_Move_WMA321" ).setHidden( true );
      win.down( "WMA331_VW" ).down( "#btn_Move_WMA202" ).setHidden( true );

      win.down( "WMA331_VW" ).getController().onView();

      win.down( "#grid_01" ).on( "itemdblclick", function ( view, record, item, index, e, eOpts ) {
        me.rSelectKey = gFactoryCode + "/" + record.get( "INPUT_NO" );
        me.onView_OutMain( record.get( "FACTORY_CODE" ), record.get( "INPUT_NO" ) );
        me.onView_OutDetail( record.get( "FACTORY_CODE" ), record.get( "INPUT_NO" ) );

        win.close();
      } );
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onView_OutMain()
   * 내용설명 : 입고등록 메인사항 조회
   *-------------------------------------------------------------------------*/
  onView_OutMain: function ( factoryCode, inputNo ) {
    var me = this;

    var store = me.getViewModel().getStore( "formStore_OutExe" );

    store.load( {
      params: {
        FACTORY_CODE: gFactoryCode,
        INPUT_NO: inputNo,
      },
      callback: function ( records, op, success ) {
        if ( success ) {
          if ( records.length == 0 ) {
            return;
          }

          var form = me.getView().down( "#form_Main" ).getForm();
          form.loadRecord( records[ 0 ] );
          me.getView().down( '#tf_InputDate_Origin' ).setValue( records[ 0 ].get( 'INPUT_DATE' ) );

          // me.rCustCode = "";
          // me.rCustName = "";
          // me.rCustKey = "";
          // me.getView().down("#tf_SelectCustCode").setValue(me.rCustCode);
          // me.getView().down("#tf_SelectCustName").setValue(me.rCustName);
        }
      },
    } );
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onView_OutMain()
   * 내용설명 : 입고등록 세부사항 조회
   *-------------------------------------------------------------------------*/
  onView_OutDetail: function ( factoryCode, inputNo ) {
    var me = this;

    me.rSelectKey = factoryCode + "/" + inputNo;
    var store = me.getViewModel().getStore( "gridStore_OutExe2" );
    store.removeAll();
    store.clearData();
    store.load( {
      params: {
        FACTORY_CODE: gFactoryCode,
        INPUT_NO: inputNo,
      },
      callback: function ( records, op, success ) {
        if ( success ) {
          if ( records.length == 0 ) {
            me.onNew();
            return;
          }
          me.getView().down( "#tfInputNo" ).setValue( inputNo );

          //사급자재소모처리 데이타 존재여부 확인
          for ( var i = 0; i < records.length; i++ ) {
            Ext.Ajax.request( {
              url: Ext.manifest.api_url + "/com/MA/WMA300/jvWMA321_04_LIST",
              params: {
                FACTORY_CODE: gFactoryCode,
                ORDER_NO: records[ i ].get( "ORDER_NO" ),
                ORDER_SEQNO: records[ i ].get( "ORDER_SEQNO" ),
                MATERIAL_CODE: records[ i ].get( "MATERIAL_CODE" ),
                WAREHOUSE_CODE: records[ i ].get( "WAREHOUSE_CODE" ),
              },
              async: false,
              success: function ( response ) {
                var obj = JSON.parse( response.responseText );

                if ( obj.data.length > 0 ) {
                  records[ i ].set( "ACTION_VIEW_FLAG", "1" );
                  records[ i ].set( "OUTPUT_REQ_NO", obj.data[ 0 ].OUTPUT_REQ_NO );
                } else {
                  records[ i ].set( "ACTION_VIEW_FLAG", "0" );
                  records[ i ].set( "OUTPUT_REQ_NO", "" );
                }
              },
              failure: function () {
                Ext.Msg.alert(
                  replaceLocale( "알림" ),
                  replaceLocale(
                    "정보를 가져오는중에 문제가 발생하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요."
                  )
                );
              },
            } );
          }

          store.commitChanges();
        }
      },
    } );
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSetValue()
   * 내용설명 : 공통코드 받는 방식
   *-------------------------------------------------------------------------*/
  onSetValue: function ( ct, rec, Code, Location ) {
    var me = this;
    switch ( Location.itemId ) {
      case "tfUseName":
        me.getView().down( "#tfUseName" ).setValue( rec.get( "CODE_NAME_FULL" ) );
        me.getView().down( "#tfUseCode" ).setValue( rec.get( "CODE_ID2" ) );
        break;
    }

    switch ( Location.dataIndex ) {
      case "USE_NAME":
        var sm = me.getView().down( "#grid_01" ).getSelectionModel().getSelection()[ 0 ];
        sm.set( "USE_CODE", rec.get( "CODE_ID2" ) );
        sm.set( "USE_NAME", rec.get( "CODE_NAME_FULL" ) );
        break;
    }

    ct.getView().close();
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onSetSingleCustomer()
   * 내용설명 : 구매처 선택후 세팅
   *-------------------------------------------------------------------------*/
  onSetSingleCustomer: function ( field, pRecord ) {
    var me = this;
    if ( field.xtype == "textfield" ) {
      me.getView().down( "#tfSearchSallerName" ).setValue( pRecord.get( "CUSTOMER_NAME" ) );
      me.getView().down( "#tfSearchSallerCode" ).setValue( pRecord.get( "CUSTOMER_CODE" ) );
    } else {
      field.setValue( pRecord.get( "CUSTOMER_NAME" ) );
      field.setCodeValue( pRecord.get( "CUSTOMER_CODE" ) );
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_CUSTOMER()
   * 내용설명 : 구매처 선택후 세팅
   *-------------------------------------------------------------------------*/
  onSet_CUSTOMER: function ( location, record ) {
    // 더블클릭시 거래처명 및 코드 셋팅(FrmCO203_Window_CT.js  onItemdblclick에서 호출하는 함수)
    var me = this;

    if ( location.xtype == "textfield" ) {
      if ( location.itemId == "tfSallerName" ) {
        me.getView().down( "#tfSallerCode" ).setValue( record.get( "CUSTOMER_CODE" ).trim() );
        me.getView().down( "#tfSallerName" ).setValue( record.get( "CUSTOMER_NAME" ).trim() );

        var grid = me.getView().down( "#grid_01" );
        var store = grid.getStore();

        for ( var i = 0; i < store.getCount(); i++ ) {
          var sm = store.getAt( i );

          sm.set( "CUSTOMER_CODE", record.get( "CUSTOMER_CODE" ) );
          sm.set( "CUSTOMER_NAME", record.get( "CUSTOMER_NAME" ) );
        }
      } else if ( ( location.itemId = "tfSearchSallerName" ) ) {
        me.getView().down( "#tfSearchSallerCode" ).setValue( record.get( "CUSTOMER_CODE" ).trim() );
        me.getView().down( "#tfSearchSallerName" ).setValue( record.get( "CUSTOMER_NAME" ).trim() );
      }
    } else if ( location.xtype == "gridpanel" ) {
      var sm = location.getSelectionModel().getSelection()[ 0 ];
      sm.set( "CUSTOMER_CODE", record.get( "CUSTOMER_CODE" ) );
      sm.set( "CUSTOMER_NAME", record.get( "CUSTOMER_NAME" ) );
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_WORK_Single()
   * 내용설명 : 창고 팝업 후 세팅
   *-------------------------------------------------------------------------*/
  onSet_WORK_Single: function ( pRocation, record, Param ) {
    var me = this;

    if ( pRocation.xtype != "textfield" ) {
      if ( Param == "Location" ) {
        var sm = pRocation.getSelectionModel().getSelection()[ 0 ];
        sm.set( "WL_CODE", record.get( "WL_CODE" ) );
        sm.set( "WL_NAME", record.get( "WL_NAME" ) );
      } else if ( Param == "WareHouse" ) {
        var sm = pRocation.getSelectionModel().getSelection()[ 0 ];
        sm.set( "WAREHOUSE_CODE", record.get( "WAREHOUSE_CODE" ) );
        sm.set( "WAREHOUSE_NAME", record.get( "WAREHOUSE_NAME" ) );
      }
    } else {
      //			var store = me.getView().down('#grid_OutExe2').getStore();
      //			for (var i=0; i<store.getCount(); i++) {
      //				var rec = store.getAt(i);
      //				rec.set('WL_CODE', record.get('WL_CODE').trim());
      //				rec.set('WL_NAME', record.get('WL_NAME').trim());
      //			}
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onView()
   * 내용설명 : 조회
   *-------------------------------------------------------------------------*/
  onView2: function ( pInputNo ) {
    var me = this;
    var grid = me.getView().down( "#grid_OutExe2" );
    var store = this.getViewModel().getStore( "gridStore_OutExe2" );
    var FACTORY_CODE = me.getView().down( "#cboFactory" ).getValue();
    var FAKE_FRDATE = Ext.util.Format.date( me.getView().down( "#df_Search01_FromDate" ).getValue(), "Ymd" );
    var FAKE_TODATE = Ext.util.Format.date( me.getView().down( "#df_Search01_ToDate" ).getValue(), "Ymd" );
    var INPUT_DATE = Ext.util.Format.date( me.getView().down( "#df_INPUT_DATE" ).getValue(), "Ymd" );
    var INPUT_REG_FLAG = "2"; //미등록만 //me.getView().down('#cboInputRegType').getValue();
    var SELLER_CODE = me.getView().down( "#tfSearchSallerCode" ).getValue();
    var CUST_CHARGE_NAME = me.getView().down( "#tfCustChargeName" ).getValue();
    var SEARCH_ITEM_NAME = me.getView().down( "#tf_Search" ).getValue();
    var PROJECT_NAME = me.getView().down( "#tf_Search" ).getValue();

    store.load( {
      params: {
        FACTORY_CODE: FACTORY_CODE,
        FAKE_FRDATE: FAKE_FRDATE,
        FAKE_TODATE: FAKE_TODATE,
        INPUT_DATE: INPUT_DATE,
        INPUT_REG_FLAG: INPUT_REG_FLAG,
        SELLER_CODE: SELLER_CODE,
        CUST_CHARGE_NAME: CUST_CHARGE_NAME,
        INPUT_NO: pInputNo,
        OPMAN_CODE: gUserId,
        SEARCH_ITEM_NAME: SEARCH_ITEM_NAME,
        PROJECT_NAME: PROJECT_NAME,
      },
      callback: function ( records, op, success ) {
        if ( success ) {
          if ( records.length == 0 ) {
            return;
          }
          store.commitChanges();
          //					grid.setStore(store);
        }
      },
    } );
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onView()
   * 내용설명 : 조회
   *-------------------------------------------------------------------------*/
  onView: function () {
    var me = this;
    me.onView_Out1();
  },

  onView_Out1: function () {
    var me = this;
    var grid = me.getView().down( "#grid_OutExe1" );
    var store = this.getViewModel().getStore( "gridStore_OutExe1" );

    var FACTORY_CODE = me.getView().down( "#cboFactory" ).getValue();
    var FAKE_FRDATE = Ext.util.Format.date( me.getView().down( "#df_Search01_FromDate" ).getValue(), "Ymd" );
    var FAKE_TODATE = Ext.util.Format.date( me.getView().down( "#df_Search01_ToDate" ).getValue(), "Ymd" );
    var INPUT_DATE = Ext.util.Format.date( me.getView().down( "#df_INPUT_DATE" ).getValue(), "Ymd" );
    var INPUT_REG_FLAG = "2"; //미등록만 //me.getView().down('#cboInputRegType').getValue();
    var SELLER_CODE = me.getView().down( "#tfSearchSallerCode" ).getValue();
    var CUST_CHARGE_NAME = me.getView().down( "#tfCustChargeName" ).getValue();
    var SEARCH_ITEM_NAME = me.getView().down( "#tf_Search" ).getValue();
    store.removeAll();
    store.clearData();
    store.load( {
      params: {
        FACTORY_CODE: FACTORY_CODE,
        FAKE_FRDATE: FAKE_FRDATE,
        FAKE_TODATE: FAKE_TODATE,
        INPUT_DATE: INPUT_DATE,
        INPUT_REG_FLAG: INPUT_REG_FLAG,
        SELLER_CODE: SELLER_CODE,
        CUST_CHARGE_NAME: CUST_CHARGE_NAME,
        INPUT_NO: "",
        OPMAN_CODE: gUserId,
        SEARCH_ITEM_NAME: SEARCH_ITEM_NAME,
      },
      callback: function ( records, op, success ) {
        if ( success ) {
          if ( records.length == 0 ) {
            return;
          } else {
            me.rCustKey = "";
            me.getView().down( "#tf_SelectCustName" ).setValue( "" );
            me.getView().down( "#tf_SelectCustCode" ).setValue( "" );


          }
        } else {
        }
      },
    } );
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onRegCheck()
   * 내용설명 : 저장시 유효성 검사
   *-------------------------------------------------------------------------*/
  onRegCheck: function ( grid ) {
    //유효성 검사
    var me = this;
    var chkCnt = 0;

    var grid = me.getView().down( "#grid_OutExe2" );
    var store = grid.getStore();

    var Input_Date = Ext.util.Format.date( me.getView().down( "#dtInputDate" ).getValue(), "Ymd" );
    var Now_Date = Ext.util.Format.date( getServerDateSync(), "Ymd" );

    if ( Input_Date > Now_Date ) {
      showToast( "알림", " 입고일은 미래날짜로 설정할 수 없습니다." );
      return;
    }

    for ( var i = 0; i < store.getCount(); i++ ) {
      var record = store.getAt( i );

      if ( record.get( "CHECK_FLAG" ) == true ) {
        if ( record.get( "INPUT_QTY" ) == 0 ) {
          showToast( "알림", "입고 수량이 0입니다." );
          onCellEditFocus2( i, "INPUT_QTY", grid );
          isThere = false;

          return;
        }

        if ( record.get( "WAREHOUSE_NAME" ) == "" ) {
          showToast( "알림", "입고창고를 선택하세요." );
          onCellEditFocus2( i, "WAREHOUSE_NAME", grid );
          isThere = false;
          return;
        }
        if ( record.get( "WL_NAME" ) == "" ) {
          showToast( "알림", "LOCATION을 선택하세요." );
          onCellEditFocus2( i, "WL_NAME", grid );
          isThere = false;
          return;
        }

        chkCnt++;
      }
    }

    if ( chkCnt == 0 ) {
      isThere = false;
      showToast( "알림", "처리할 입고건을 선택하여 주십시요." );
      return;
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onReg()
   * 내용설명 : 저장
   *-------------------------------------------------------------------------*/
  onReg: function () {
    var me = this;

    var form = me.getView().down( "#form_Main" ).getForm(),
      values = form.getFieldValues();
    var grid = me.getView().down( "#grid_OutExe2" );
    var store = grid.getStore();

    var CLOSING_DATE = me.getView().down( "#tf_ClosingDate" ).getValue();
    var INPUT_DATE_ORIGIN = me.getView().down( "#tf_InputDate_Origin" ).getValue();
    var INPUT_DATE = Ext.util.Format.date( me.getView().down( "#df_INPUT_DATE" ).getValue(), "Ymd" );
    var Main_No = me.getView().down( "#tfInputNo" ).getValue();
    var selectCustCode = me.getView().down( "#tf_SelectCustCode" ).getValue();
    var selectCustName = me.getView().down( "#tf_SelectCustName" ).getValue();
    if ( store.getCount() == 0 ) {
      Ext.Msg.alert( "알림", "입고처리 대상이 없습니다." );
      return;
    }

    if ( Main_No != "" ) {
      if ( INPUT_DATE_ORIGIN <= CLOSING_DATE ) {
        Ext.Msg.alert( "알림", "입고일은 입출고 마감일 이전으로 선택할 수 없습니다." );
        return;
      }
    } else {
      if ( INPUT_DATE <= CLOSING_DATE ) {
        Ext.Msg.alert( "알림", "입고일은 입출고 마감일 이전으로 선택할 수 없습니다." );
        return;
      }

      if ( selectCustCode == "" || selectCustName == "" ) {
        if ( selectCustCode == "" ) {
          Ext.Msg.alert( "알림", "구매처코드가 없습니다." );
        }
        if ( selectCustName == "" ) {
          Ext.Msg.alert( "알림", "구매처명이 없습니다." );
        }
        return;
      }
    }

    for ( var i = 0; i < store.getCount(); i++ ) {
      var rec = store.getAt( i );
      if ( !rec.get( "WL_NAME" ) || rec.get( "WL_NAME" ) == "" ) {
        Ext.Msg.alert( "알림", "저장위치를 선택하세요." );
        return;
      }
    }

    me.getView().getEl().mask( replaceLocale( "데이터 처리중.." ) );
    Ext.Ajax.request( {
      method: "POST",
      url: Ext.manifest.api_url + "/com/MA/WMA300/jvWMA321_02_IUD",
      params: {
        TMA205VO: Ext.encode( me.onItemsMain( form ) ),
        TMA206VO: Ext.encode( me.onItemsDetail() ),
      },
      success: function ( response ) {
        var obj = response.responseText ? Ext.JSON.decode( response.responseText ) : response.responseJson;

        if ( obj && obj.success == "false" ) {
          Ext.MessageBox.show( {
            title: TITLE_ERROR,
            msg: obj.message,
            icon: Ext.MessageBox.ERROR,
            buttons: Ext.Msg.OK,
          } );
          me.getView().getEl().unmask();
          return;
        }
        showToast( TITLE_INFO, MESSAGE_REG );
        me.getView().down( "#tfInputNo" ).setValue( obj.INPUT_NO );
        me.getView().getEl().unmask();
        me.onView_Out1();
        me.onView_OutDetail( obj.FACTORY_CODE, obj.INPUT_NO );
        me.rSelectKey = obj.FACTORY_CODE + "/" + obj.INPUT_NO;
      },

      failure: function () {
        me.getView().getEl().unmask();
      },
    } );
  },

  onItemsMain: function ( form ) {
    var me = this;
    var input_no = me.getView().down( "#tfInputNo" ).getValue();
    const record = form.getValues();

    record.FACTORY_CODE = gFactoryCode;
    record.INPUT_NO = input_no == "" ? "" : input_no;
    record.INPUT_TYPE = "0";

    // record.SELECT_CUSTOMER =
    //   form.findField("SELECT_CUSTOMER_CODE").getValue() != ""
    //     ? form.findField("SELECT_CUSTOMER_CODE").getValue()
    //     : form.findField("CUSTOMER_CODE").getValue();
    record.SELECT_CUSTOMER =
      me.getView().down( "#tf_SelectCustCode" ).getValue() != ""
        ? me.getView().down( "#tf_SelectCustCode" ).getValue()
        : form.findField( "CUSTOMER_CODE" ).getValue();
    record.INPUT_EMP_CODE = gUserId;
    record.INPUT_DEPT_CODE = gDeptCode;
    record.REMARK = "";
    record.ANY_FLAG = "0";

    record.IUD = "IU";
    record.OPMAN_CODE = gUserId;

    return record;
  },

  onItemsDetail: function () {
    var me = this;

    let items = [];
    var grid = me.getView().down( "#grid_OutExe2" );
    var store = grid.getStore();

    for ( var i = 0; i < store.getCount(); i++ ) {
      const record = store.getAt( i );

      if ( record.dirty ) {
        record.set( "SEQ", record.get( "SEQ" ) != null ? record.get( "SEQ" ) : 0 );
        record.set( "OPMAN_CODE", gUserId );
        record.set( "IUD", "IU" );

        record.data.MANUFACTURE_DATE = Ext.util.Format.date( me.getView().down( "#df_INPUT_DATE" ).getValue(), "Ymd" );
        record.data.EXPIRE_DATE = Ext.util.Format.date( me.getView().down( "#df_INPUT_DATE" ).getValue(), "Ymd" );
        record.data.INPUT_DATE = Ext.util.Format.date( me.getView().down( "#df_INPUT_DATE" ).getValue(), "Ymd" );
        record.data.VIEW_LOT_NO = record.data.SYSTEM_LOT_NO;

        items.push( record.data );
      }
    }

    return items;
  },
  onItemsDelete: function () {
    var me = this;

    let items = [];
    var grid = me.getView().down( "#grid_OutExe2" );
    var store = grid.getStore();

    for ( var i = 0; i < store.getCount(); i++ ) {
      const record = store.getAt( i );

      if ( record.get( "DELETE" ) ) {
        record.set( "SEQ", record.get( "SEQ" ) != null ? record.get( "SEQ" ) : 0 );
        record.set( "OPMAN_CODE", gUserId );
        record.set( "IUD", "D" );

        record.data.MANUFACTURE_DATE = Ext.util.Format.date( me.getView().down( "#df_INPUT_DATE" ).getValue(), "Ymd" );
        record.data.EXPIRE_DATE = Ext.util.Format.date( me.getView().down( "#df_INPUT_DATE" ).getValue(), "Ymd" );
        record.data.INPUT_DATE = Ext.util.Format.date( me.getView().down( "#df_INPUT_DATE" ).getValue(), "Ymd" );
        record.data.VIEW_LOT_NO = record.data.SYSTEM_LOT_NO;

        items.push( record.data );
      }
    }

    return items;
  },
  //==========================================
  //입고 상세등록 함수
  //==========================================
  onReg_OutDetail: function ( mainKey, form ) {
    var me = this;

    var grid = me.getView().down( "#grid_OutExe2" );
    var store = grid.getStore();

    for ( var i = 0; i < store.getCount(); i++ ) {
      var rec = store.getAt( i );

      if ( rec.dirty ) {
        rec.set( "FACTORY_CODE", mainKey.split( "/" )[ 0 ] );
        rec.set( "INPUT_NO", mainKey.split( "/" )[ 1 ] );
        rec.set( "OPMAN_CODE", gUserId );
        rec.set( "IUD", "IU" );
        rec.set( "INPUT_TOTAL_AMT", parseFloat( rec.get( "INPUT_AMT" ) ) + parseFloat( rec.get( "VALUE_ADDED_TAX" ) ) );
        rec.set( "INPUT_DATE", Ext.util.Format.date( me.getView().down( "#df_INPUT_DATE" ).getValue(), "Ymd" ) );
      }
    }

    store.sync( {
      success: function () {
        me.onView_OutMain( mainKey.split( "/" )[ 0 ], mainKey.split( "/" )[ 1 ] );
        me.onView_OutDetail( mainKey.split( "/" )[ 0 ], mainKey.split( "/" )[ 1 ] );
        me.onView();
      },
      callback: function () { },
    } );
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onRowCopy()
   * 내용설명 : 분할
   *-------------------------------------------------------------------------*/
  onRowCopy: function ( grid, rowIndex, colIndex ) {
    var me = this;

    grid.getSelectionModel().select( rowIndex );

    var data = grid.getSelectionModel().getSelection()[ 0 ];
    var store = grid.getStore();

    //		var form = me.getView().down('#form_Main').getForm();

    var grid_Material = me.getView().down( "#grid_01" );
    var sm = grid_Material.getSelectionModel().getSelection()[ 0 ];

    //		if (Number(data.get('REVISION_SEQ')) != Number(sm.get('REVISION_SEQ'))) {
    //			return;
    //		}
    var record = {
      //조회쿼리 기준으로 세팅함.
      FACTORY_CODE: sm.get( "FACTORY_CODE" ),
      ORDER_NO: sm.get( "ORDER_NO" ),
      ORDER_SEQNO: sm.get( "ORDER_SEQNO" ),
      CUSTOMER_CODE: sm.get( "CUSTOMER_CODE" ),
      ORDER_DATE: sm.get( "ORDER_DATE" ),
      ORDER_EMP_NAME: sm.get( "ORDER_EMP_NAME" ),
      STATUS_GBN: sm.get( "STATUS_GBN" ),
      CUSTOMER_NAME: sm.get( "CUSTOMER_NAME" ),
      MATERIAL_CODE: sm.get( "MATERIAL_CODE" ),
      MATERIAL_NAME: sm.get( "MATERIAL_NAME" ),
      MATERIAL_SPEC: sm.get( "MATERIAL_SPEC" ),
      MANUFACTORY: sm.get( "MANUFACTORY" ),
      PART_NO: sm.get( "PART_NO" ),
      LOT_FLAG: sm.get( "LOT_FLAG" ),
      UNIT_NAME: sm.get( "UNIT_NAME" ),
      ORDER_QTY: sm.get( "ORDER_QTY" ),
      UNIT_QTY: sm.get( "UNIT_QTY" ),
      DELIVERY_DATE: sm.get( "DELIVERY_DATE" ),
      FAKE_INPUT_QTY: Number( sm.get( "FAKE_INPUT_QTY" ) ) / 2,
      FAKE_INPUT_UPRICE: sm.get( "FAKE_INPUT_UPRICE" ),
      FAKE_INPUT_AMOUNT: Number( sm.get( "FAKE_INPUT_AMOUNT" ) ) / 2,
      ORDER_UPRICE: sm.get( "ORDER_UPRICE" ),
      ORDER_AMOUNT: sm.get( "ORDER_AMOUNT" ),
      WAREHOUSE_CODE: sm.get( "WAREHOUSE_CODE" ),
      WAREHOUSE_NAME: sm.get( "WAREHOUSE_NAME" ),
      USE_CODE: sm.get( "USE_CODE" ),
      USE_NAME: sm.get( "USE_NAME" ),
      ACDFNM: sm.get( "ACDFNM" ),
      T_ORDER_NO: sm.get( "T_ORDER_NO" ),
      T_ORDER_HISTNO: sm.get( "T_ORDER_HISTNO" ),
      T_ORDER_SEQNO: sm.get( "T_ORDER_SEQNO" ),
      T_ORDER_ORIGIN_FLAG: sm.get( "T_ORDER_ORIGIN_FLAG" ),
      T_ITEM_CODE: sm.get( "T_ITEM_CODE" ),
      T_ITEM_NAME: sm.get( "T_ITEM_NAME" ),
      CF_FLAG: sm.get( "CF_FLAG" ),
      DRAWING_NO: sm.get( "DRAWING_NO" ),
      ADV_PAY: sm.get( "ADV_PAY" ),
      PLANT_CODE: sm.get( "PLANT_CODE" ),
      PLANT_NAME: sm.get( "PLANT_NAME" ),
      PURCHASE_REQ_NO: sm.get( "PURCHASE_REQ_NO" ),
      NGD_QTY: sm.get( "NGD_QTY" ),
      OUT_MAT_CNT: sm.get( "OUT_MAT_CNT" ),
      INSPECTFLAG: sm.get( "INSPECTFLAG" ),
      CURRENCY_CODE: sm.get( "CURRENCY_CODE" ),
      CURRENCY_RATE: sm.get( "CURRENCY_RATE" ),
      CODE_NAME_FULL: sm.get( "CODE_NAME_FULL" ),
      ORDER_FUPRICE: sm.get( "ORDER_FUPRICE" ),
      REMARK: sm.get( "REMARK" ),
      FAKE_INPUT_NO: sm.get( "FAKE_INPUT_NO" ),
      FAKE_INPUT_SEQNO: sm.get( "FAKE_INPUT_SEQNO" ),
      FAKE_FLAG: sm.get( "FAKE_FLAG" ),
      INSPECT_CONF_FLAG: sm.get( "INSPECT_CONF_FLAG" ),
      INPUT_FLAG: sm.get( "INPUT_FLAG" ),

      EXPIRE_DATE: sm.get( "EXPIRE_DATE" ),
      MANUFACTURE_DATE: sm.get( "MANUFACTURE_DATE" ),
      SYSTEM_LOT_NO: "",
      VIEW_LOT_NO: "",

      OPMAN_CODE: "",
      IUD: "IU",
    };

    store.insert( rowIndex + 1, record );

    //		onCellEditFocus2(rowIndex+1, 6, grid.ownerGrid);

    //		store.each(function(record, index) {
    //
    //			record.set('OPMAN_CODE', gUserId);
    //			record.set('IUD', 'IU');
    //		});
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onDelete()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onDelete: function () {
    var me = this;
    var isThare = false;

    var grid = me.getView().down( "#grid_OutExe2" );
    var store = grid.getStore();
    var form = me.getView().down( "#form_Main" );

    var isThere = false;
    var sCnt = 0;
    for ( var i = 0; i < store.getCount(); i++ ) {
      var rec = store.getAt( i );
      if ( rec.get( "DELETE" ) ) {
        sCnt += 1;
        isThere = true;
      }
    }

    if ( !isThere ) {
      Ext.Msg.alert( "알림", "삭제 대상을 선택하세요." );
      return false;
    }

    // 폼의 최초 세팅값을 다시 설정함.
    var fields = form.getForm().getFields().items;
    Ext.each( fields, function ( field ) {
      field.originalValue = field.beginValue;
    } );

    if ( !me.rSelectKey ) {
      var records = [];
      for ( var i = 0; i < store.getCount(); i++ ) {
        var rec = store.getAt( i );

        if ( rec.get( "DELETE" ) ) {
          rec.set( "OPMAN_CODE", gUserId );
          rec.set( "IUD", "D" );
          records.push( rec );
        }
      }
      store.remove( records );
    }

    Ext.MessageBox.show( {
      title: "알림",
      msg: "해당 입고번호[" + me.rSelectKey.split( "/" )[ 1 ] + "]의 입고내역을 삭제할까요?",
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.WARNING,
      buttonText: {
        yes: "예(Y)",
        no: "아니요(N)",
      },
      fn: function ( btn ) {
        if ( btn == "yes" ) {
          me.getView().getEl().mask( replaceLocale( "데이터 처리중.." ) );
          Ext.Ajax.request( {
            method: "POST",
            url: Ext.manifest.api_url + "/com/MA/WMA300/jvWMA321_02_IUD",
            params: {
              TMA206DELETE: Ext.encode( me.onItemsDelete() ),
            },
            success: function ( response ) {
              var obj = response.responseText ? Ext.JSON.decode( response.responseText ) : response.responseJson;

              if ( obj && obj.success == "false" ) {
                Ext.MessageBox.show( {
                  title: TITLE_ERROR,
                  msg: obj.message,
                  icon: Ext.MessageBox.WARNING,
                  buttons: Ext.Msg.OK,
                } );
                me.getView().getEl().unmask();
                return;
              }
              showToast( TITLE_INFO, MESSAGE_DELETE );

              me.getView().getEl().unmask();
              me.onView_OutDetail( "000001", me.getView().down( "#tfInputNo" ).getValue() );
              me.onView_Out1();
            },

            failure: function () {
              me.getView().getEl().unmask();
            },
          } );
        }
      },
    } );

    /*
    Ext.MessageBox.show({
      title: "알림",
      msg: "해당 입고번호[" + me.rSelectKey.split("/")[1] + "]의 입고내역을 삭제할까요?",
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.WARNING,
      buttonText: {
        yes: "예(Y)",
        no: "아니요(N)",
      },
      fn: function (btn) {
        if (btn == "yes") {
          for (var i = 0; i < store.getCount(); i++) {
            var rec = store.getAt(i);
  
            if (rec.get("DELETE")) {
              rec.set("WL_CODE", "");
              rec.set("INPUT_TOTAL_AMT", 0);
              rec.set("PLANT_CODE", "");
              rec.set("OPMAN_CODE", gUserId);
              rec.set("IUD", "D");
            } else {
              store.remove(rec);
            }
          }
  
          store.sync({
            success: function () {
              showToast("알림", "삭제 하였습니다.");
  
              //상단 입고대상조회
              me.onView();
              store.reload();
  
              if (store.count() == 0) {
                form.getForm().reset();
                store.removeAll();
                store.clearData();
                me.getView().down("#df_INPUT_DATE").setValue(getServerDateSync());
              }
            },
            callback: function () {},
          });
        }
      },
    });
    */
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onClearTrigger()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onClearTrigger: function ( field ) {
    var me = this;

    var grid = field.up( "grid" );
    console.log( "****onClearTrigger****" );
    switch ( field.itemId ) {
      //			case 'tfSallerName': {
      //
      //		    	field.setValue('');
      //		    	me.getView().down('#tfSallerName').setValue('');
      //		    	me.getView().down('#tfSallerCode').setValue('');
      //		    	field.getTrigger('clear').hide();
      //
      //				break;
      //			}
      case "tfSearchSallerName": {
        field.setValue( "" );
        me.getView().down( "#tfSearchSallerName" ).setValue( "" );
        me.getView().down( "#tfSearchSallerCode" ).setValue( "" );
        // field.getTrigger("clear").hide();

        break;
      }
      case "cboCurrency": {
        field.setValue( "" );
        //				field.up('form').getForm().findField('TAX_FLAG').setValue('1');
        //				field.up('form').getForm().findField('VAT_GBN').setValue('0');
        field.up( "form" ).getForm().findField( "CURRENCY_RATE" ).setValue( 0 );

        field.up( "form" ).getForm().findField( "IMPORT_FLAG" ).setValue( "0" );
        field.up( "form" ).getForm().findField( "TAX_FLAG" ).setValue( "1" );
        field.up( "form" ).getForm().findField( "VAT_GBN" ).setValue( "1" );

        var grid = me.getView().down( "#OrderDetailList" );
        var store = grid.getStore();

        store.each( function ( record ) {
          record.set( "ORDER_UPRICE", 0 );
          record.set( "ORDER_AMOUNT", 0 );
          record.set( "ORDER_VAT_AMT", 0 );
          record.set( "ORDER_FUPRICE", 0 );
          record.set( "ORDER_FAMT", 0 );

          record.set( "VAT_DFLAG", "1" );
          record.set( "VAT_DGBN", "1" );
        } );
        break;
      }
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onChange()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onChange: function ( field, value ) {
    var me = this;

    switch ( field.itemId ) {
      case "tfSallerName": {
        if ( value.length > 0 ) {
          field.getTrigger( "search" ).hide();
          field.getTrigger( "clear" ).show();
        } else {
          field.getTrigger( "search" ).show();
          field.getTrigger( "clear" ).hide();

          me.onRemove_FieldValue( field );
        }
        break;
      }
      case "df_INPUT_DATE": {
        var store = me.getView().down( "#grid_OutExe2" ).getStore();
        for ( var i = 0; i < store.getCount(); i++ ) {
          var rec = store.getAt( i );
          if ( rec ) {
            rec.set( "INPUT_DATE", Ext.util.Format.date( me.getView().down( "#df_INPUT_DATE" ).getValue(), "Ymd" ) );
          }
        }
        break;
      }
      case "tfSearchSallerName": {
        if ( value.length > 0 ) {
          field.getTrigger( "search" ).hide();
          // field.getTrigger("clear").show();
        } else {
          field.getTrigger( "search" ).show();
          // field.getTrigger("clear").hide();

          me.onRemove_FieldValue( field );
        }
        break;
      }
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onRemove_FieldValue()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onRemove_FieldValue: function ( field ) {
    var me = this;

    if ( field.itemId == "tfSallerName" ) {
      me.getView().down( "#tfSallerCode" ).setValue( "" );
    } else if ( field.itemId == "tfSearchSallerName" ) {
      me.getView().down( "#tfSearchSallerName" ).setValue( "" );
      me.getView().down( "#tfSearchSallerCode" ).setValue( "" );
    }
    field.setValue( "" );
  },
  onGetCurrencyRate: function ( form ) {
    var me = this;

    var dDate = Ext.util.Format.date( form.findField( "INPUT_DATE" ).getValue(), "Ymd" );
    var currency = form.findField( "CURRENCY_CODE" ).getDisplayValue();

    var store = me.getViewModel().getStore( "store_Currency" );
    store.load( {
      params: {
        url: "https://www.koreaexim.go.kr/site/program/financial/exchangeJSON",
        authkey: "kSO82793NWr2QFVHUqRHhnhV5W2xsW1L",
        searchdate: dDate,
        data: "AP01",
      },
      callback: function ( records, op, success ) {
        if ( success ) {
          if ( records.length == 0 ) {
            Ext.Msg.alert( "알림", "환율정보를 가져올 수 없습니다." );
            form.findField( "CURRENCY_RATE" ).setValue( 0 );
            return;
          }
          store.each( function ( record ) {
            if ( record.get( "cur_unit" ).substring( 0, 3 ) == currency ) {
              form.findField( "CURRENCY_RATE" ).setValue( record.get( "deal_bas_r" ).replace( ",", "" ) );
            }
          } );
        }
      },
    } );
  },
  /*저장위치 세팅 */
  onSetSingleLocation: function ( pGrid, pRecord ) {
    var me = this;

    const record = pGrid.getSelection()[ 0 ];
    record.set( "WL_CODE", pRecord.get( "WL_CODE" ) );
    record.set( "WL_NAME", pRecord.get( "WL_NAME" ) );
  },
  onSetSingleWareHouse: function ( pGrid, pRecord ) {
    var me = this;

    const record = pGrid.getSelection()[ 0 ];
    record.set( "WAREHOUSE_CODE", pRecord.get( "WAREHOUSE_CODE" ) );
    record.set( "WAREHOUSE_NAME", pRecord.get( "WAREHOUSE_NAME" ) );
  },

  onMove_WMA321_WIN01: function ( grid, rowIndex, cellIndex ) {
    var me = this;

    grid.getSelectionModel().select( rowIndex );
    var sm = grid.getSelectionModel().getSelection()[ 0 ];

    var win;
    if ( !win ) {
      win = Ext.create( "iPlusERP.view.MA.WMA300.WMA321_WIN01" );
      win.getController().pCtrl = me;
      win.getController().pLocation = me.getView().down( "#grid_OutExe2" );
      win.getController().pOrder_No = sm.get( "ORDER_NO" ); //발주구분
      win.getController().pOrder_SeqNo = sm.get( "ORDER_SEQNO" );
      win.getController().pMaterial_Code = sm.get( "MATERIAL_CODE" );
      win.getController().pWarehouseCode = sm.get( "CUSTOMER_CODE" );
      win.getController().pInputDate = sm.get( "INPUT_DATE" );
      win.getController().pInputNo = sm.get( "INPUT_NO" );
      win.getController().pInputSeqNo = sm.get( "INPUT_SEQNO" );
      win.getController().pCustCode = sm.get( "CUSTOMER_CODE" );

      win.getController().onView_01();
      win.getController().onView_02();
    }
    win.show();
  },
} );
