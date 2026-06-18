Ext.define('iPlusERP.view.common.ContextMenu.CommonMenu', {
	extend: 'Ext.menu.Menu',	
	items: [
		{
			text: '액셀 저장',
			iconCls: 'x-fas fa-file-excel',
			handler: function (menu) {
				// console.log(this);
				Ext.MessageBox.prompt('알림', '파일명을 입력하세요.', function (btn, text) {
					if (btn == 'ok') {
						if (text == '') {
							Ext.Msg.alert('알림', '파일명을 입력하세요.');
							return;
						}

						menu.up('grid').saveDocumentAs({
							type: 'xlsx',
							title: text,
							fileName: text + '.xlsx',
							includeSummary: true
						});
					}
					
				}, this);
			}
		}
	]
});
