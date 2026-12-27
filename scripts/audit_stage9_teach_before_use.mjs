import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import esbuild from 'esbuild';

const ROOT = process.cwd();
const TMP_OUT = path.join(ROOT, '.tmp_stage9_audit.mjs');

async function loadStage9() {
  const entryCode = `export { STAGE_9_BUNDLE } from './src/data/curriculum/stages/stage9.ts';`;
  await esbuild.build({
    stdin: { contents: entryCode, resolveDir: ROOT, loader: 'ts' },
    bundle: true,
    platform: 'node',
    format: 'esm',
    outfile: TMP_OUT,
    logLevel: 'silent',
  });
  try {
    const mod = await import(`${pathToFileURL(TMP_OUT).href}?t=${Date.now()}`);
    return mod.STAGE_9_BUNDLE;
  } finally {
    if (fs.existsSync(TMP_OUT)) fs.unlinkSync(TMP_OUT);
  }
}

/**
 * Strict per-token rules: every code token/API/variable in `signature` or
 * `exampleFromNotebook` must have its own specific concept explained in
 * `term`, `meaning`, or `beginnerGotcha` on the current card or an earlier card.
 */
const TEACH_BEFORE_USE_RULES = [
  {
    id: 'import_alias',
    codePattern: /\bimport\s+\S+\s+as\s+\w+/,
    taughtPattern: /\bas\b|viết\s*tắt/i,
    label: 'cú pháp import ... as ... (đặt tên viết tắt)',
  },
  {
    id: 'sample_rate',
    codePattern: /\b(SAMPLE_RATE|sr)\b/,
    taughtPattern: /sample\s*rate|tần\s*số\s*lấy\s*mẫu/i,
    label: 'sample rate (SAMPLE_RATE / sr)',
  },
  {
    id: 'target_samples',
    codePattern: /\bTARGET_SAMPLES\b/,
    taughtPattern: /88\.?200|4\s*giây|TARGET_SAMPLES/i,
    label: 'số mẫu cố định 4 giây (TARGET_SAMPLES)',
  },
  {
    id: 'mono_channel',
    codePattern: /\bmono\b/,
    taughtPattern: /\bmono\b|một\s*kênh/i,
    label: 'âm thanh 1 kênh (mono)',
  },
  {
    id: 'librosa_lib',
    codePattern: /\blibrosa\b/,
    taughtPattern: /\blibrosa\b/i,
    label: 'thư viện librosa',
  },
  {
    id: 'pandas_lib',
    codePattern: /\b(pd|pandas|read_csv)\b/,
    taughtPattern: /\bpandas\b|\bCSV\b/i,
    label: 'thư viện pandas / CSV',
  },
  {
    id: 'numpy_lib',
    codePattern: /\b(np|numpy)\b/,
    taughtPattern: /\bnumpy\b/i,
    label: 'thư viện NumPy',
  },
  {
    id: 'pytorch_lib',
    codePattern: /\b(torch|optim)\b/,
    taughtPattern: /\bpytorch\b|mạng\s*nơ-?ron/i,
    label: 'thư viện PyTorch',
  },
  {
    id: 'torch_nn',
    codePattern: /\btorch\.nn\b|\bnn\b/,
    taughtPattern: /torch\.nn|mạng\s*nơ-?ron/i,
    label: 'module torch.nn (dựng mạng nơ-ron)',
  },
  {
    id: 'gpu_cuda',
    codePattern: /\b(DEVICE|cuda|is_available|get_device_properties|get_device_name)\b/,
    taughtPattern: /\bcuda\b|\bVRAM\b|torch\.device/i,
    label: 'kiểm tra CUDA / GPU / VRAM (torch.device, is_available)',
  },
  {
    id: 'os_path_join',
    codePattern: /\bos\.path\.join\b/,
    taughtPattern: /os\.path\.join|nối\s*đường\s*dẫn/i,
    label: 'os.path.join (nối đường dẫn)',
  },
  {
    id: 'os_makedirs',
    codePattern: /\bos\.makedirs\b|\bexist_ok\b/,
    taughtPattern: /os\.makedirs|tạo\s*thư\s*mục/i,
    label: 'os.makedirs(..., exist_ok=True)',
  },
  {
    id: 'cache_dir',
    codePattern: /\b(CACHE_DIR|LOCALAPPDATA)\b/,
    taughtPattern: /\bCACHE_DIR\b|lưu\s*(ảnh|tạm|cache)/i,
    label: 'CACHE_DIR (thư mục lưu cache)',
  },
  {
    id: 'checkpoint_dir',
    codePattern: /\bCHECKPOINT_DIR\b/,
    taughtPattern: /\bCHECKPOINT_DIR\b|lưu\s*(mô\s*hình|checkpoint)/i,
    label: 'CHECKPOINT_DIR (thư mục lưu mô hình)',
  },
  {
    id: 'seed_repro',
    codePattern: /\b(SEED|set_seed|manual_seed|manual_seed_all)\b/,
    taughtPattern: /\bseed\b/i,
    label: 'seed ngẫu nhiên',
  },
  {
    id: 'cudnn_flags',
    codePattern: /\bcudnn\.(deterministic|benchmark)\b/,
    taughtPattern: /cudnn\.deterministic|cudnn\.benchmark/i,
    label: 'cờ cudnn.deterministic / cudnn.benchmark',
  },
  {
    id: 'fold_split',
    codePattern: /\b(fold|TRAIN_FOLDS|VAL_FOLD|TEST_FOLD)\b/,
    taughtPattern: /\bfold\b|ngăn/i,
    label: 'ngăn dữ liệu (fold)',
  },
  {
    id: 'n_fft_param',
    codePattern: /\b(N_FFT|n_fft)\b/,
    taughtPattern: /\bN_FFT\b|độ\s*dài\s*khung/i,
    label: 'độ dài khung STFT (N_FFT)',
  },
  {
    id: 'hop_length_param',
    codePattern: /\b(HOP_LENGTH|hop_length)\b/,
    taughtPattern: /\bHOP_LENGTH\b|bước\s*nhảy/i,
    label: 'bước nhảy STFT (HOP_LENGTH)',
  },
  {
    id: 'mel_spec',
    codePattern: /\b(N_MELS|n_mels|melspectrogram)\b/,
    taughtPattern: /\bN_MELS\b|128\s*dải|dải\s*Mel/i,
    label: 'số dải Mel (N_MELS / 128 dải)',
  },
  {
    id: 'decibel_db',
    codePattern: /\bpower_to_db\b/,
    taughtPattern: /\bdecibel\b|\bdB\b/i,
    label: 'thang Decibel (dB)',
  },
  {
    id: 'augmentation',
    codePattern: /\b(apply_time_stretch|apply_pitch_shift|apply_spec_augment|STRETCH_RATE_RANGE|PITCH_STEPS_RANGE)\b/,
    taughtPattern: /tăng\s*cường|augmentation|augment/i,
    label: 'tăng cường dữ liệu (augmentation)',
  },
  {
    id: 'dataset_loader',
    codePattern: /\b(Dataset|DataLoader|CachedUrbanSoundDataset)\b/,
    taughtPattern: /\bDataset\b|\bDataLoader\b/i,
    label: 'Dataset / DataLoader',
  },
  {
    id: 'mfcc_baseline',
    codePattern: /\b(mfcc|SVC|StandardScaler|RandomForestClassifier)\b/,
    taughtPattern: /\bMFCC\b|\bSVM\b|Random\s*Forest/i,
    label: 'Baseline MFCC / SVM / Random Forest',
  },
  {
    id: 'cnn_layers',
    codePattern: /\b(Conv2d|BatchNorm2d|ReLU|MaxPool2d|Dropout2d|AdaptiveAvgPool2d|ConvBlock|UrbanSoundCNN)\b/,
    taughtPattern: /tích\s*chập|conv|relu|batchnorm|maxpool|dropout|khối/i,
    label: 'các tầng 2D CNN',
  },
  {
    id: 'training_loop',
    codePattern: /\b(CrossEntropyLoss|backward|zero_grad|Adam|weight_decay|ReduceLROnPlateau)\b/,
    taughtPattern: /\bloss\b|lan\s*ngược|optimizer|learning\s*rate|huấn\s*luyện/i,
    label: 'vòng lặp huấn luyện / loss / optimizer',
  },
  {
    id: 'eval_metrics',
    codePattern: /\b(classification_report|confusion_matrix|predict_audio_file)\b/,
    taughtPattern: /ma\s*trận\s*nhầm\s*lẫn|precision|recall|f1|file\s*mới|dự\s*đoán/i,
    label: 'đánh giá chi tiết / suy luận',
  },
  {
    id: 'df_head_len',
    codePattern: /\b(head|len|display)\s*\(/,
    taughtPattern: /head\(\)|len\(|display\(/i,
    label: 'hàm head() / len() / display()',
  },
  {
    id: 'df_class_names',
    codePattern: /\b(drop_duplicates|sort_values|tolist|enumerate)\b/,
    taughtPattern: /drop_duplicates|sort_values|tolist|enumerate/i,
    label: 'chuỗi xử lý CLASS_NAMES (drop_duplicates, sort_values, tolist, enumerate)',
  },
  {
    id: 'eda_plot_countplot',
    codePattern: /\b(subplots|countplot|value_counts|tick_params|tight_layout|plt\.show)\b/,
    taughtPattern: /subplots|countplot|value_counts|tick_params|tight_layout|plt\.show/i,
    label: 'vẽ biểu đồ EDA (subplots, countplot, value_counts, tick_params, tight_layout, plt.show)',
  },
  {
    id: 'librosa_load',
    codePattern: /\blibrosa\.load\b/,
    taughtPattern: /librosa\.load/i,
    label: 'hàm librosa.load()',
  },
  {
    id: 'df_isna_sum',
    codePattern: /\bisna\s*\(/,
    taughtPattern: /\.isna\(/i,
    label: 'phương thức .isna()',
  },
  {
    id: 'df_dropna',
    codePattern: /\bdropna\s*\(/,
    taughtPattern: /dropna/i,
    label: 'phương thức dropna()',
  },
  {
    id: 'df_drop_cols',
    codePattern: /\bdrop\s*\(\s*columns\s*=/,
    taughtPattern: /drop\(|columns=/i,
    label: 'phương thức drop(columns=...)',
  },
  {
    id: 'df_fillna',
    codePattern: /\bfillna\s*\(/,
    taughtPattern: /fillna/i,
    label: 'phương thức fillna()',
  },
  {
    id: 'df_mean_median_mode',
    codePattern: /\.(mean|median|mode)\s*\(/,
    taughtPattern: /\b(mean|median|mode)\b/i,
    label: 'thống kê mean / median / mode',
  },
  {
    id: 'series_time_fill',
    codePattern: /\.(ffill|bfill|interpolate)\s*\(/,
    taughtPattern: /ffill|bfill|interpolate/i,
    label: 'điền chuỗi thời gian (ffill, bfill, interpolate)',
  },
  {
    id: 'knn_imputer',
    codePattern: /\b(KNNImputer|fit_transform|n_neighbors|X_num)\b/,
    taughtPattern: /KNNImputer|fit_transform|n_neighbors|X_num/i,
    label: 'KNNImputer / n_neighbors / fit_transform / X_num',
  },
  {
    id: 'astype_int',
    codePattern: /\.astype\s*\(/,
    taughtPattern: /astype/i,
    label: 'phương thức .astype()',
  },
  {
    id: 'df_duplicated',
    codePattern: /\b(duplicated|drop_duplicates)\s*\(/,
    taughtPattern: /duplicated|drop_duplicates/i,
    label: 'phương thức duplicated() / drop_duplicates()',
  },
  {
    id: 'class_weight',
    codePattern: /\b(compute_class_weight|class_weight)\b/,
    taughtPattern: /compute_class_weight|class_weight/i,
    label: 'compute_class_weight / class_weight',
  },
  {
    id: 'sklearn_split',
    codePattern: /\b(train_test_split|test_size|random_state|stratify)\b/,
    taughtPattern: /train_test_split|test_size|random_state|stratify/i,
    label: 'train_test_split / test_size / random_state / stratify',
  },
  {
    id: 'group_split_cv',
    codePattern: /\b(GroupShuffleSplit|GroupKFold|n_splits)\b/,
    taughtPattern: /GroupShuffleSplit|GroupKFold|n_splits/i,
    label: 'GroupShuffleSplit / GroupKFold / n_splits',
  },
  {
    id: 'df_isin',
    codePattern: /\.isin\s*\(/,
    taughtPattern: /\.isin\(/i,
    label: 'phương thức .isin()',
  },
  {
    id: 'librosa_fix_length',
    codePattern: /\bfix_length\s*\(/,
    taughtPattern: /fix_length/i,
    label: 'hàm librosa.util.fix_length()',
  },
  {
    id: 'np_pad',
    codePattern: /\bnp\.pad\s*\(/,
    taughtPattern: /np\.pad/i,
    label: 'hàm np.pad()',
  },
  {
    id: 'librosa_trim_norm',
    codePattern: /\b(effects\.trim|util\.normalize)\s*\(/,
    taughtPattern: /effects\.trim|util\.normalize/i,
    label: 'librosa.effects.trim() / librosa.util.normalize()',
  },
  {
    id: 'zscore_eps',
    codePattern: /\b1e-6\b/,
    taughtPattern: /1e-6/i,
    label: 'hằng số tránh chia 0 (1e-6)',
  },
  {
    id: 'tensor_unsqueeze',
    codePattern: /\b(torch\.tensor|unsqueeze|dtype=torch\.float32)\b/,
    taughtPattern: /torch\.tensor|unsqueeze|float32/i,
    label: 'torch.tensor / dtype=torch.float32 / .unsqueeze()',
  },
  {
    id: 'chroma_stft',
    codePattern: /\bchroma_stft\b/,
    taughtPattern: /chroma_stft/i,
    label: 'hàm librosa.feature.chroma_stft()',
  },
  {
    id: 'aug_configs',
    codePattern: /\b(DEFAULT_AUG|OFFLINE_AUG|random\.uniform)\b/,
    taughtPattern: /DEFAULT_AUG|OFFLINE_AUG|random\.uniform/i,
    label: 'DEFAULT_AUG / OFFLINE_AUG / random.uniform()',
  },
  {
    id: 'aug_functions',
    codePattern: /\b(time_stretch|pitch_shift|spec\.clone|SPECAUG_TIME_MASK|SPECAUG_FREQ_MASK)\b/,
    taughtPattern: /time_stretch|pitch_shift|spec\.clone|SPECAUG_TIME_MASK|SPECAUG_FREQ_MASK/i,
    label: 'time_stretch / pitch_shift / spec.clone / SPECAUG_*',
  },
  {
    id: 'cache_pt',
    codePattern: /\b(build_feature_cache|cache_path|os\.path\.exists|torch\.save)\b|\.half\s*\(/,
    taughtPattern: /build_feature_cache|cache_path|os\.path\.exists|torch\.save|\.half\(/i,
    label: 'build_feature_cache / cache_path / os.path.exists / torch.save / .half()',
  },
  {
    id: 'dataset_methods',
    codePattern: /\b(__init__|__len__|__getitem__|BATCH_SIZE|shuffle)\b/,
    taughtPattern: /__init__|__len__|__getitem__|BATCH_SIZE|shuffle/i,
    label: '__init__ / __len__ / __getitem__ / BATCH_SIZE / shuffle',
  },
  {
    id: 'mfcc_concat',
    codePattern: /\b(n_mfcc|np\.concatenate|axis=1)\b/,
    taughtPattern: /n_mfcc|np\.concatenate|axis=1/i,
    label: 'n_mfcc / np.concatenate / axis=1',
  },
  {
    id: 'svm_pipeline',
    codePattern: /\b(kernel|gamma|make_pipeline|accuracy_score)\b/,
    taughtPattern: /kernel|gamma|make_pipeline|accuracy_score/i,
    label: 'kernel / gamma / make_pipeline / accuracy_score',
  },
  {
    id: 'tree_rf_lr',
    codePattern: /\b(DecisionTreeClassifier|max_depth|n_estimators|n_jobs|LogisticRegression|max_iter)\b/,
    taughtPattern: /DecisionTreeClassifier|max_depth|n_estimators|n_jobs|LogisticRegression|max_iter/i,
    label: 'DecisionTreeClassifier / max_depth / n_estimators / n_jobs / LogisticRegression / max_iter',
  },
  {
    id: 'conv2d_params',
    codePattern: /\b(kernel_size|padding|bias|in_channels|out_channels|inplace)\b/,
    taughtPattern: /kernel_size|padding|bias|in_channels|out_channels|inplace/i,
    label: 'kernel_size / padding / bias / in_channels / out_channels / inplace',
  },
  {
    id: 'nn_module_structure',
    codePattern: /\b(nn\.Module|super\(\)\.__init__|nn\.Sequential|def forward|torch\.flatten)\b/,
    taughtPattern: /nn\.Module|super\(\)\.__init__|nn\.Sequential|forward|torch\.flatten/i,
    label: 'nn.Module / super().__init__() / nn.Sequential / forward / torch.flatten',
  },
  {
    id: 'cnn_params_count',
    codePattern: /\b(DROPOUT_CONV|DROPOUT_FC|NUM_CLASSES|numel|requires_grad)\b|\.parameters\s*\(/,
    taughtPattern: /DROPOUT_CONV|DROPOUT_FC|NUM_CLASSES|numel|requires_grad|\.parameters\(/i,
    label: 'DROPOUT_CONV / DROPOUT_FC / NUM_CLASSES / parameters / numel / requires_grad',
  },
  {
    id: 'train_softmax_loss',
    codePattern: /\b(torch\.softmax|dim=1|criterion|LEARNING_RATE|WEIGHT_DECAY)\b/,
    taughtPattern: /torch\.softmax|dim=1|criterion|LEARNING_RATE|WEIGHT_DECAY/i,
    label: 'torch.softmax / dim=1 / criterion / LEARNING_RATE / WEIGHT_DECAY',
  },
  {
    id: 'train_eval_scheduler',
    codePattern: /\b(train_one_epoch|evaluate_model|model\.eval|no_grad|patience|factor|EARLY_STOP_PATIENCE|state_dict|load_state_dict|ckpt_path)\b/,
    taughtPattern: /train_one_epoch|evaluate_model|model\.eval|no_grad|patience|factor|EARLY_STOP_PATIENCE|state_dict|load_state_dict|ckpt_path/i,
    label: 'train_one_epoch / evaluate_model / model.eval / no_grad / patience / factor / EARLY_STOP_PATIENCE / state_dict / load_state_dict',
  },
  {
    id: 'tuning_and_main_eval',
    codePattern: /\b(tuning_lrs|idxmin|best_lr|train_new_model|checkpoint_name|verbose|main_model|test_loader|y_preds_main|y_trues_main)\b/,
    taughtPattern: /tuning_lrs|idxmin|best_lr|train_new_model|checkpoint_name|verbose|main_model|test_loader|y_preds_main|y_trues_main/i,
    label: 'tuning_lrs / idxmin / best_lr / train_new_model / checkpoint_name / verbose / main_model / test_loader / y_preds_main / y_trues_main',
  },
  {
    id: 'ablation_and_report',
    codePattern: /\b(ablation_aug|df_ablation|abl_acc|abl_history|epochs_x|target_names|digits=|output_dict|report_dict)\b|\.round\s*\(/,
    taughtPattern: /ablation_aug|df_ablation|abl_acc|abl_history|epochs_x|target_names|digits=|output_dict|report_dict|\.round\(/i,
    label: 'ablation_aug / df_ablation / .round() / abl_acc / abl_history / epochs_x / target_names / digits= / output_dict / report_dict',
  },
  {
    id: 'error_analysis_cm',
    codePattern: /\b(class_f1_rows|cm_norm|keepdims|sns\.heatmap|annot|fmt=|cmap=|confused_pairs|np\.where|wrong_indices)\b/,
    taughtPattern: /class_f1_rows|cm_norm|keepdims|sns\.heatmap|annot|fmt=|cmap=|confused_pairs|np\.where|wrong_indices/i,
    label: 'class_f1_rows / cm_norm / keepdims / sns.heatmap / annot / fmt / cmap / confused_pairs / np.where / wrong_indices',
  },
  {
    id: 'inference_predict',
    codePattern: /\b(spec_input|np\.argsort|top3_indices|max_prob)\b/,
    taughtPattern: /spec_input|np\.argsort|top3_indices|max_prob/i,
    label: 'spec_input / np.argsort / top3_indices / max_prob',
  },
];

async function main() {
  const bundle = await loadStage9();
  const cards = bundle.cards;

  const firstTaughtAt = new Map();
  for (let i = 0; i < cards.length; i++) {
    const prose = `${cards[i].term}\n${cards[i].meaning}\n${cards[i].beginnerGotcha ?? ''}`;
    for (const rule of TEACH_BEFORE_USE_RULES) {
      if (!firstTaughtAt.has(rule.id) && rule.taughtPattern.test(prose)) {
        firstTaughtAt.set(rule.id, { idx: i, id: cards[i].id, unitCode: cards[i].unitCode, term: cards[i].term });
      }
    }
  }

  const violations = [];
  const cellJumpViolations = [];
  let maxCellSeen = 0;
  let cardsWithCode = 0;

  for (let i = 0; i < cards.length; i++) {
    const card = cards[i];
    const sig = card.signature ?? '';
    const cellNums = [...sig.matchAll(/\bCell\s+(\d+)(?:\s*[–-]\s*(\d+))?/gi)].flatMap((m) =>
      m[2] ? [Number(m[1]), Number(m[2])] : [Number(m[1])]
    );
    for (const cellNum of cellNums) {
      if (maxCellSeen > 0 && cellNum > maxCellSeen + 1) {
        cellJumpViolations.push({
          cardId: card.id,
          unitCode: card.unitCode,
          term: card.term,
          cellNum,
          maxCellSeen,
        });
      }
      if (cellNum > maxCellSeen) {
        maxCellSeen = cellNum;
      }
    }

    const codeSurface = `${sig}\n${card.exampleFromNotebook ?? ''}`.trim();
    if (!codeSurface) continue;
    cardsWithCode++;

    const codeLines = codeSurface.split('\n');
    for (let lineNo = 0; lineNo < codeLines.length; lineNo++) {
      const rawLine = codeLines[lineNo];
      const codeOnly = rawLine.split('#')[0].trim();
      if (!codeOnly) continue;

      for (const rule of TEACH_BEFORE_USE_RULES) {
        if (rule.codePattern.test(codeOnly)) {
          const taught = firstTaughtAt.get(rule.id);
          if (!taught || taught.idx > i) {
            violations.push({
              cardId: card.id,
              unitCode: card.unitCode,
              term: card.term,
              line: codeOnly,
              ruleLabel: rule.label,
              taughtAt: taught ? `${taught.id} (${taught.unitCode}: ${taught.term})` : 'CHƯA TỪNG ĐƯỢC GIẢI THÍCH',
            });
          }
        }
      }
    }
  }

  console.log('=== STAGE 9 TEACH-BEFORE-USE AUDIT ===');
  console.log(`Total Stage 9 cards: ${cards.length} | Cards with code: ${cardsWithCode} | Violations: ${violations.length}`);

  // Readability check: flag dense walls of text (> 280 chars in a single paragraph without bullets/tables)
  const denseParagraphs = [];
  for (const card of cards) {
    for (const para of card.meaning.split(/\n\s*\n/)) {
      const p = para.trim();
      if (!p.startsWith('-') && !p.startsWith('|') && !/^\d+\./.test(p) && p.length > 280) {
        denseParagraphs.push({ id: card.id, unitCode: card.unitCode, term: card.term, len: p.length });
      }
    }
  }
  if (denseParagraphs.length > 0) {
    console.error(`\n[FAIL] Có ${denseParagraphs.length} đoạn văn dài >280 ký tự (bắt buộc tách gạch đầu dòng cho dễ đọc):`);
    for (const d of denseParagraphs) {
      console.error(`  - [${d.id} | ${d.unitCode}] "${d.term}" (${d.len} ký tự)`);
    }
  }

  if (violations.length > 0) {
    console.error('\n[FAIL] Phát hiện code dùng khái niệm trước khi được giải thích:');
    for (const v of violations) {
      console.error(`  - [${v.cardId} | ${v.unitCode}] "${v.term}"`);
      console.error(`    Dòng code : ${v.line}`);
      console.error(`    Thiếu nền : ${v.ruleLabel} (mãi tới ${v.taughtAt} mới dạy)`);
    }
  }

  if (cellJumpViolations.length > 0) {
    console.error('\n[FAIL] Phát hiện nhảy cóc cell notebook (chỉ được tiến tối đa +1 so với maxCell đã dùng):');
    for (const c of cellJumpViolations) {
      console.error(`  - [${c.cardId} | ${c.unitCode}] "${c.term}": dùng Cell ${c.cellNum} khi maxCell mới là ${c.maxCellSeen} (tối đa được dùng Cell ${c.maxCellSeen + 1})`);
    }
  }

  if (violations.length > 0 || denseParagraphs.length > 0 || cellJumpViolations.length > 0) {
    process.exit(1);
  }

  console.log('ALL STAGE 9 TEACH-BEFORE-USE CHECKS PASSED.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
