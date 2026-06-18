/***************************************************************************
 * 프로그램명 : 인사급여 > 인사정보 > 부서등록 > 부서 생성 win창
 * 파  일  명 : WHR102_WIN01Controller
 * 작  성  자 : 김유진
 * 작  성  일 : 2024.04.17
 * 테  이  블 : 
 * 참조 테이블: 
 * 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 부서 생성 win창 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.HR.WHR100.WHR102_WIN01Controller', {
	extend: 'Ext.app.ViewController',
	alias: 'controller.WHR102_WIN01',

	rSelectRecord: false, // 사용자가 선택한 그리드의 값
	rMenuType: false, // 사용자가 선택한 메뉴 타입(01. 새부서등록, 02. 부서편집, 03. 부서 삭제)

	pCtrl: false, // 호출한 부모 컨트롤
	pLocation: false, // 호출한 부모에서 세틸할곳 메인
	pLocationSub: false, // 호출한 부모에서 세팅할곳 서브

	init: function () {
		this.control(
			{
				'WHR102_WIN01': {
					boxready: 'onBoxReady'
				},
				'WHR102_WIN01 button': {
					click: 'onClickBtn'
				}
			}
		);

	},

	onBoxReady: function () {
		var me = this;

		me.onView();
	},

	// 조회
	onView: function () {
		var me = this;

		if (me.rMenuType == '01') {
			me.getView().setTitle('부서생성');
			me.getView().down('#fieldcontainer_02').setHidden(false);
			me.getView().down('#tf_02').setValue(me.rSelectRecord.get('DEPT_NM')); 	 		//상위부서이름
			me.getView().down('#tf_03').setValue(me.rSelectRecord.get('id'));				//상위부서코드
			me.getView().down('#tf_10').setValue(me.rSelectRecord.get('COST_GBN'));			//원가구분
			me.getView().down('#tf_11').setValue(me.rSelectRecord.get('SALES_MNG_FLAG'));   //영업실적관리
		} else if (me.rMenuType == '02') {
			me.getView().setTitle('부서편집');
			me.getView().down('#fieldcontainer_02').setHidden(true);
			me.getView().down('#tf_04').setValue(me.rSelectRecord.get('DEPT_NM'));
			me.getView().down('#tf_05').setValue(me.rSelectRecord.get('id'));
			me.getView().down('#tf_06').setValue(me.rSelectRecord.get('DEPARTMENT_HEAD_NAME'));
			me.getView().down('#tf_07').setValue(me.rSelectRecord.get('LINK_DEPTCODE'));
			me.getView().down('#tf_09').setValue(me.rSelectRecord.get('DEPARTMENT_HEAD'));
			me.getView().down('#tf_10').setValue(me.rSelectRecord.get('COST_GBN'));
			me.getView().down('#tf_11').setValue(me.rSelectRecord.get('SALES_MNG_FLAG'));
		}
	},

	onClickBtn: function (btn) {
		var me = this;

		if (btn.itemId == 'btn_Apply') {
			if (me.rMenuType == '01') {
				me.onSave(btn);
			} else if (me.rMenuType == '02') {
				me.onModify(btn);
			}
		}
	},


	// 신규 저장
	onSave: function (btn) {
		var me = this;

		var form = me.getView().down('#form');

		if (!form.isValid()) {
			Ext.Msg.alert(replaceLocale(TITLE_INFO), replaceLocale(MESSAGE_FIELD_VALIDATION));
			return;
		}

		var store = Ext.create('Ext.data.Store', {
			alias: 'maxStore',
			autoload: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreMax_13',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		});

		if (me.rSelectRecord) {
			// 부서코드 MAX값 가져오기 
			store.load({
				callback: function (records, operation, success) {
					if (success) {
						var record = {
							id: records[0].id + '',
							DEPARTMENT_NAME: me.getView().down('#tf_04').getValue(),
							FACTORY_CODE: gFactoryCode,
							FACTORY_NAME: gCompanyName,
							REG_DATE: Ext.util.Format.date(new Date(), 'YmdHis'),
							CHANGE_DATE: Ext.util.Format.date(new Date(), 'YmdHis'),
							OPMAN_CODE: gUserId,
							USE_FLAG: '1',
							DEPARTMENT_SEQ: records[0].id + '',
							PARENT_CODE: me.rSelectRecord.get('id'),//records[0].id,
							VIEW_SEQ: 0,
							DEPARTMENT_HEAD_NAME: me.getView().down('#tf_06').getValue(),
							DEPARTMENT_HEAD: me.getView().down('#tf_09').getValue(),
							LINK_DEPTCODE: me.getView().down('#tf_07').getValue(),
							COST_GBN: me.getView().down('#tf_10').getValue(),
							expanded: true,
							IUD: 'IU'
						};

						me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

						Ext.Ajax.request({
							method: 'POST',
							url: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR102_01_IUD',
							params: {
								data: Ext.encode(record),
							},
							success: function (response) {
								var obj = response.responseText ? Ext.JSON.decode(response.responseText) : response.responseJson;
								me.getView().getEl().unmask();

								if (obj && obj.success == 'false') {
									Ext.MessageBox.show({
										title: TITLE_ERROR,
										msg: obj.message,
										icon: Ext.MessageBox.ERROR,
										buttons: Ext.Msg.OK
									});
									return;
								}
								showToast(TITLE_INFO, MESSAGE_REG);
								btn.up('window').close();
							},
							failure: function () {
								me.getView().getEl().unmask();
							}
						});
					}
				}
			})
		}
	},

	// 수정
	onModify: function (btn) {
		var me = this;

		var form = me.getView().down('#form');

		if (form.isValid()) {

			if (me.rSelectRecord) {
				me.rSelectRecord.set('DEPARTMENT_NAME', me.getView().down('#tf_04').getValue());
				me.rSelectRecord.set('DEPARTMENT_HEAD', me.getView().down('#tf_09').getValue());
				me.rSelectRecord.set('DEPARTMENT_HEAD_NAME', me.getView().down('#tf_06').getValue());
				me.rSelectRecord.set('LINK_DEPTCODE', me.getView().down('#tf_07').getValue());
				me.rSelectRecord.set('COST_GBN', me.getView().down('#tf_10').getValue());
				me.rSelectRecord.set('SALES_MNG_FLAG', me.getView().down('#tf_11').getValue());
				me.rSelectRecord.set('OPMAN_CODE', gUserId);
				me.rSelectRecord.set('FACTORY_CODE', gFactoryCode);
				me.rSelectRecord.set('FACTORY_NAME', gCompanyName);
				me.rSelectRecord.set('IUD', 'IU');

				me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

				Ext.Ajax.request({
					method: 'POST',
					url: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR102_01_IUD',
					params: {
						data: Ext.encode(me.rSelectRecord.data),
					},
					success: function (response) {
						var obj = response.responseText ? Ext.JSON.decode(response.responseText) : response.responseJson;
						me.getView().getEl().unmask();

						if (obj && obj.success == 'false') {
							Ext.MessageBox.show({
								title: TITLE_ERROR,
								msg: obj.message,
								icon: Ext.MessageBox.ERROR,
								buttons: Ext.Msg.OK
							});
							return;
						}
						showToast(TITLE_INFO, MESSAGE_REG);
						btn.up('window').close();
					},
					failure: function () {
						me.getView().getEl().unmask();
					}
				});
			}
		}
	},

	onrender: function (c) {
		var me = this;

		if (c.reference == 'tf_06') {
			c.getEl().on('dblclick', function () {
				var win;
				if (!win) {
					win = Ext.create({ xtype: 'FrmHR107_Window' });
					win.lookup('tf_03').setValue('WHR102_WIN01');
					win.lookup('tf_04').setValue('007');
				}
				win.show();
			});
		}
	},

	onClose: function () {
		this.getView().close();
	}
});