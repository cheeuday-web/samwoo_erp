/***************************************************************************
 * 프로그램명 : 품질관리>제품검사>성적서등록 - 서류구비 팝업
 * 파  일  명 : WQC203_WIN01_CT.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2019.03.20
 * 수정이력 
 *    1. 2019.03.20
 *       - 수정자   : 손다연
 *       - 수정내역 : 
 * 설      명 : 서류구비 조회 및 변경하는 controller
 ***************************************************************************/

/*=========================================================================
 * 주요 이벤트 
 *-------------------------------------------------------------------------
 *	1) onView()
 *		- 조회버튼 클릭
 *	2) onReg()
 *		- 입력 또는 수정된 작업실 데이터 저장
 *=========================================================================*/

Ext.define('iPlusERP.controller.QC.WQC200.WQC203_WIN01_CT', {
	extend: 'Ext.app.ViewController',

    alias: 'controller.WQC203_WIN01_CT',
    
    rSelect: 0,
	
    pFactoryCode: '',
    pInspectSheetNo: '',
    pFileDocuCode: '',
    pFileName: '',
    pFileSize: '',
    pFileType: '',
    
	init: function() {
		this.control(
			{
				'WQC203_WIN01_CT': {
					
				},
				'#btnAdd': {
					click: this.onAddFile
				}
			}
		);
	},
	
	// 조회버튼 클릭
	onView: function() {
		var me = this;
		
		var grid = me.getView().down('#grid_01');
		var store = this.getViewModel().getStore('gridStore_01');
		
		store.load({
			params: {
				FACTORY_CODE: me.pFactoryCode,
				INSPECT_SHEET_NO: me.pInspectSheetNo,
				OPMAN_CODE: gUserId
			},
			callback: function(records, op, success) {
				if (success) {
					
				}
			}
		});
	},
	
	// 첨부파일 시작
	onAddFile: function() {
		var me = this;
		
		var uploadField = '';
		
		uploadField = Ext.getCmp('f_IN_203_01');
		uploadField.fileInputEl.dom.click();
	},
	
	onUploadChange: function(field, value) {
		var me = this;
		
		var upload = field.fileInputEl.dom;
		var files = upload.files;
		
		me.pFileName = files[0].name;
		me.pFileSize = files[0].size;
		me.pFileType = getFileType(files[0].name);
		
		me.onLfn_TQC211A_IUD();
		me.ftpSubmit();
	},
	
	onLfn_TQC211A_IUD: function() {
		var me = this;
		
		Ext.Ajax.request({
			url: Ext.manifest.api_url + '/com/common/jvStoreMax_05',
			method: 'GET',
			async: false,
			params: {
				DOCU_CODE: '',
			},
			success: function(response) {
				var obj = JSON.parse(response.responseText);
				
				var newDocuCode = obj[0].DOCU_CODE;
				
				var myObj = {
					FACTORY_CODE: me.pFactoryCode,
					INSPECT_SHEET_NO: me.pInspectSheetNo,
					DOCU_SEQ: '0',
					DOCU_CODE: newDocuCode,
					DOCU_NAME: me.pFileName,
					FILE_SIZE: me.pFileSize,
					FILE_TYPE: me.pFileType,
					OPMAN_CODE: gUserId,
					IUD: 'IU'
				}
				
				Ext.Ajax.request({
					url: Ext.manifest.api_url + '/com/QC/WQC200/jvWQC203_WIN01_IUD',
					method: 'POST',
					async: false,
					params: {
						data: Ext.util.JSON.encode(myObj)
					},
					success: function(response) {
						me.pFileDocuCode = newDocuCode;
					},
					failure : function(){
						Ext.Msg.alert('알림', '서류를 등록하는데 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
						return;
					}
				});
			}
		});
	},
	
	ftpSubmit: function() {
		var me = this;
		
		var form = me.getView().down('#form_Docu').getForm();
		
		form.submit({
			url: Ext.manifest.api_url + '/com/etc/jvFileUpload?DOCU_CODE=' + me.pFileDocuCode + '&GUBUN_CODE=01',
			waitMsg: '파일 업로드중...',
			success: function(fp, res) {
				showToast('알림', '파일을 업로드 하였습니다.');
				me.onView();
			},
			failure: function(response, request) {
				Ext.Msg.alert('알림', '첨부파일을 등록하는데 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
				
				var myObj = {
					FACTORY_CODE: me.pFactoryCode,
					INSPECT_SHEET_NO: me.pInspectSheetNo,
					DOCU_CODE: me.pFileDocuCode,
					OPMAN_CODE: gUSerId,
					IUD: 'D'
				}
				
				Ext.Ajax.request({
					url: Ext.manifest.api_url + '/com/QC/WQC200/jvWQC203_WIN01_IUD',
					method: 'POST',
					params: {
						data: Ext.util.JSON.encode(myObj)
					},
					success: function(response) {
						me.pFileDocuCode = '';
					},
					failure: function() {
						Ext.Msg.alert('알림', '서류 정보를 삭제하는 중에 문제가 발생 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
						return;
					}
				});
			}
		})
	},
	
	onDownloadFile: function(cell, td, cellIndex, record, tr, rowIndex, e, eOpts) {
		var me = this;
		
		if (cellIndex == 1) {
			var docuCode = record.data['DOCU_CODE'];
			var docuName = record.data['DOCU_NAME'];
			
			var url = Ext.manifest.api_url + '/com/etc/jvFileDownload2?FileCode=' + docuCode + '&FileName=' + encodeURIComponent(docuName) + '&GubunCode=01';
			window.open(url, '_self');
		}
	},
	
	onRemoveFile: function(grid, rowIndex, colIndex, item, e, record, row) {
		var me = this;
				
		Ext.MessageBox.show({
			title: '알림',
			msg: '현재 등록된 첨부파일은 ' + record.data['DOCU_NAME'] + ' 입니다.<br/>해당 첨부파일을 삭제하시겠습니까?',
			buttons: Ext.Msg.YESNO,
			icon: Ext.MessageBox.INFO,
			buttonText: {
				yes: '예(Y)',
				no: '아니요(N)'
			},
			fn: function(btn) {
				if (btn == 'yes') {
					var myObj = {
						FACTORY_CODE: record.data['FACTORY_CODE'],
						INSPECT_SHEET_NO: record.data['INSPECT_SHEET_NO'],
						DOCU_SEQ: record.data['DOCU_SEQ'],
						DOCU_CODE: record.data['DOCU_CODE'],
						OPMAN_CODE: gUserId,
						IUD: 'D'
					}
					
					Ext.Ajax.request({
						url: Ext.manifest.api_url + '/com/QC/WQC200/jvWQC203_WIN01_IUD',
						method: 'POST',
						params: {
							data: Ext.util.JSON.encode(myObj)
						},
						success: function(response) {
							me.pFileName = '';
							me.pFileSize = '';
							me.pFileType = '';
							
							me.onView();
						},
						failure: function() {
							Ext.Msg.alert('알림', '서류 정보를 삭제하는 중에 문제가 발생 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
							return;
						}
					});
				}
			}
		});
	}
	// 첨부파일 종료
});