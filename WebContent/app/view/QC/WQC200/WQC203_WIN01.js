Ext.define('iPlusERP.view.QC.WQC200.WQC203_WIN01', {
	extend: 'Ext.window.Window',
	xtype: 'WQC203_WIN01',
	title: '첨부서류',
    width: 500,
	height: 600,
	modal: true,
	resizable: false,
	scrollable: true,	
    closeToolText: '닫기',
    layout: 'fit',
	requires: [
		'iPlusERP.controller.QC.WQC200.WQC203_WIN01_CT',
		'iPlusERP.store.QC.WQC200.WQC203_WIN01_ST'
	],
	controller: 'WQC203_WIN01_CT',
	viewModel: {
		type: 'WQC203_WIN01_ST'
    },
	items: [
		{
			xtype: 'form',
			itemId: 'form_Docu',
			items: [
				{ 
					xtype: 'grid',
					itemId: 'grid_01',
					flex: 1,
					title: '첨부서류 항목',
					selModel: 'cellmodel',
					bind: {
						store: '{gridStore_01}'
					},
					tools: [
						{
							xtype: 'filefield',
							id: 'f_IN_203_01',
							name: 'uploadFile',
							emptyText: '첨부파일을 선택해주세요.',
							buttonOnly: true,
							hidden: true,
							listeners: {
								change: 'onUploadChange'
							}
						},
						{
							xtype: 'button',
							itemId: 'btnAdd',
							margin: '0 1 0 0',
							ui: 'default-small',
							text: '등록'
						}
					],
					viewConfig: {
						emptyText: '<center>데이터가 없습니다.</center>',
						stripeRows: true,
						enableTextSelection: false,
						getRowClass: function (record) { //멀티라인
							return 'multilineGridCls';
						}
					},
					columns: [
						{
		                    xtype: 'rownumberer',
		                    style: 'text-align:center;',
		                    align: 'center',
		                    menuDisabled: true,
		                    sortable: false
		                },
						{
							xtype: 'gridcolumn',
							dataIndex: 'DOCU_NAME',
							name: 'DOCU_NAME',
							text: '첨부서류명',
							style: 'text-align:center',
							align: 'left',
							flex: 1,
							menuDisabled: true,
							sortable: false,
							renderer: function(value, metaData, record) {
								var FILE_EXT = record.get('FILE_EXT');
								
								if (FILE_EXT == null) {
									return '';
								}
								
								if (FILE_EXT == 'pdf') {
									value = '<i class="fa fa-file-pdf-o" aria-hidden="true" style="font-size:14px;"></i> ' + value;
								} else if (FILE_EXT == 'xlsx' || FILE_EXT == 'xls') {
									value = '<i class="fa fa-file-excel-o" aria-hidden="true" style="font-size:14px;"></i> ' + value;
								} else if (FILE_EXT == 'zip') {
									value = '<i class="fa fa-file-archive-o" aria-hidden="true" style="font-size:14px;"></i> ' + value;
								} else if (FILE_EXT == 'docx' || FILE_EXT == 'doc') {
									value = '<i class="fa fa-file-word-o" aria-hidden="true" style="font-size:14px;"></i> ' + value;
								} else if (FILE_EXT == 'pptx' || FILE_EXT == 'ppt') {
									value = '<i class="fa fa-file-powerpoint-o" aria-hidden="true" style="font-size:14px;"></i> ' + value;
								} else if (FILE_EXT == 'txt') {
									value = '<i class="fa fa-file-text-o" aria-hidden="true" style="font-size:14px;"></i> ' + value;
								} else if (FILE_EXT == 'jpg' || FILE_EXT == 'jpeg' || FILE_EXT == 'png' || FILE_EXT == 'bmp' || FILE_EXT == 'gif') {
									value = '<i class="fa fa-file-image-o" aria-hidden="true" style="font-size:14px;"></i> ' + value;
//								} else if (FILE_EXT == null) {
//									value = '<i class="fa fa-file-o" aria-hidden="true" style="font-size:14px;"></i> ' + value;
								}
								
								if (Number(record.get('FILE_SIZE')) > 0) {
									value = value + ' (' + number_with_delimiter(number_to_human_size(Number(record.get('FILE_SIZE')))) + ')';
								}
								
								return '<div class="docuLink_css">' + value + '</div>';
							}
						},
						{
							xtype: 'actioncolumn',
							text: '삭제',
							width: 80,
							style: 'text-align:center;',
							align: 'center',
							menuDisabled: true,
							sortable: false,
							items: [
		                    	{
			                        iconCls: 'x-fas fa-minus-square', 
			                        handler: 'onRemoveFile'
		                    	}
		                    ]
						}
					],
					listeners: {
						cellclick: 'onDownloadFile'
					}
				}
			]
		}
	]
});